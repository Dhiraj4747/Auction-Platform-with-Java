import { useState } from "react";
import { ImageOff, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import { COLORS } from "../../colors";
import Card from "../../Card";
import SectionTitle from "../../Sectiontitle";
import { useAuctionSelection } from "./AuctionSelectionProvider";
import { placeBid } from "../../service/BidService";
import { useToast } from "../../component/ToastProvider";


function getStartTimeStamp(auction){
  if(auction.startDateTime){
    return new Date(auction.startDateTime).getTime();
  }
  const date = auction.startDate;
  const time = auction.startTime || "00:00:00";

  return new Date(`${date}T${time}`).getTime();

}

function getEndTimestamp(auction) {
  if (auction.endDateTime) {
    return new Date(auction.endDateTime).getTime();
  }

  const date = auction.endDate;
  const time = auction.endTime || "23:59:59";

  return new Date(`${date}T${time}`).getTime();
}

// Formats a timestamp as "06 Jul, 09:00 am" for display on the card.
function formatDateTime(timestamp) {
  if (!timestamp || Number.isNaN(timestamp)) return "—";
  return new Date(timestamp).toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function BidCard({ auction, onRemove }) {

  const { showToast } = useToast();
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());

    useEffect(() => {
    const interval = setInterval(() => {
        setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
    }, []);

  const inputStyle = {
    width: "100%",
    background: COLORS.ink,
    border: `1px solid ${COLORS.hairline}`,
    color: COLORS.parchment,
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 14,
    padding: "10px 12px",
    borderRadius: 2,
    outline: "none",
  };
  const labelStyle = {
    fontSize: 11,
    color: COLORS.stoneDim,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: 6,
    display: "block",
  };

  const startTs = getStartTimeStamp(auction);
  const endTs = getEndTimestamp(auction);
  const hasStarted = currentTime >= startTs;
  const hasEnded = currentTime >= endTs;
  const canBid = hasStarted && !hasEnded;


  async function handleSubmit(e) {
    e.preventDefault();

     if (!canBid) {
      showToast("Auction is not active.", "error");
      return;
    }

    if (!qty || !price) return;

    try {

        const bid = {
            auctionId: auction.auctionId,
            quantity: Number(qty),
            price: Number(price)
        };

        await placeBid(bid);

        showToast("Bid placed successfully!", "success");

        setQty("");
        setPrice("");

    } catch (error) {

        console.error(error);

        showToast("Unable to place bid.", "error");
    }
}

  return (
    <Card style={{ position: "relative", display: "flex", alignItems: "center", gap: 28, padding: 24 }}>
      <button
        onClick={() => onRemove(auction.auctionId)}
        title="Remove from floor"
        style={{
          position: "absolute", top: 12, right: 12,
          background: "transparent", border: "none", color: COLORS.stoneDim,
          cursor: "pointer", padding: 4, display: "flex",
        }}
      >
        <X size={16} />
      </button>

      {/* Left: image */}
      <div style={{
        width: 96, height: 96, flexShrink: 0, borderRadius: 2,
        background: `linear-gradient(135deg, ${COLORS.ink3}, ${COLORS.ink})`,
        border: `1px solid ${COLORS.hairline}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: COLORS.stoneDim,
      }}>
        <ImageOff size={20} />
      </div>

      {/* Center: Bid heading + current bid */}
      <div style={{ flex: 1, textAlign: "center", minWidth: 0 }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
          color: COLORS.stoneDim, marginBottom: 6,
        }}>
          {auction.product} · {auction.auctionId}
        </div>
        <h1 style={{
          fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 30,
          margin: 0, lineHeight: 1,
        }}>
          Bid
        </h1>
        <div style={{
          fontSize: 11, color: COLORS.stoneDim, textTransform: "uppercase",
          letterSpacing: "0.05em", marginTop: 14,
        }}>
          Current bid
        </div>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 24,
          color: COLORS.brass, marginTop: 4,
        }}>
          ₹{auction.price}
        </div>

        {/* Start / End date-time */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 28,
          marginTop: 16, paddingTop: 14, borderTop: `1px solid ${COLORS.hairline}`,
        }}>
          <div>
            <div style={{
              fontSize: 10.5, color: COLORS.stoneDim, textTransform: "uppercase",
              letterSpacing: "0.05em", marginBottom: 4,
            }}>
              Start
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>
              {formatDateTime(startTs)}
            </div>
          </div>
          <div>
            <div style={{
              fontSize: 10.5, color: COLORS.stoneDim, textTransform: "uppercase",
              letterSpacing: "0.05em", marginBottom: 4,
            }}>
              End
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>
              {formatDateTime(endTs)}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Qty, Price, Submit */}
      <form onSubmit={handleSubmit} style={{ width: 200, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <label style={labelStyle}>Qty</label>
          <input
            type="number"
            disabled={!canBid}
            min="1"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder={String(auction.quantity ?? 1)}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Price</label>
          <input
            type="number"
            disabled={!canBid}
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder={String(auction.price)}
            style={inputStyle}
          />
        </div>
        <button
          type="submit"
          style={{
            background: COLORS.brass, color: COLORS.ink, border: "none",
            padding: "11px 16px", fontSize: 14, fontWeight: 600,
            borderRadius: 2, cursor: "pointer",
          }}
        >
          Submit bid
        </button>
        {confirmation && (
          <div style={{ fontSize: 12, color: COLORS.green, textAlign: "center" }}>
            Bid queued: {confirmation.qty} @ ₹{confirmation.price}
          </div>
        )}
      </form>
    </Card>
  );
}

export default function AuctionFloor() {
  const navigate = useNavigate();
  const { selected, removeAuction } = useAuctionSelection();
  const auctions = Array.from(selected.values());

  return (
    <div>
      <SectionTitle
        eyebrow="Live now"
        title="Auction Floor"
        desc="Place your bid on the lots you selected from Market Watch."
      />

      {auctions.length === 0 ? (
        <Card style={{ textAlign: "center", padding: 40 }}>
          <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, marginBottom: 8 }}>
            No lots on the floor yet
          </h3>
          <p style={{ color: COLORS.stone, fontSize: 14, marginBottom: 20 }}>
            Select one or more lots on Market Watch to bring them here for bidding.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              background: COLORS.brass, color: COLORS.ink, border: "none",
              padding: "11px 20px", fontSize: 14, fontWeight: 600,
              borderRadius: 2, cursor: "pointer",
            }}
          >
            Go to Market Watch
          </button>
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {auctions.map((auction) => (
            <BidCard key={auction.auctionId} auction={auction} onRemove={removeAuction} />
          ))}
        </div>
      )}
    </div>
  );
}