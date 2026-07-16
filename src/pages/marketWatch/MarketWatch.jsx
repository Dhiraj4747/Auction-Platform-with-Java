import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

import { COLORS } from "../../colors";
import Card from "../../Card";
import SectionTitle from "../../Sectiontitle";
import Pill from "../../Pill";

import { getAllAuctions } from "../../service/AuctionService";
import { useAuctionSelection } from "../auctionFloor/AuctionSelectionProvider";
import { getAuctionStatus } from "./AuctionTime";

const TABS = [
  { key: "past", label: "Past Auctions" },
  { key: "live", label: "Live Auctions" },
  { key: "future", label: "Future Auctions" },
];

function Stat({ label, value, valueColor }) {
  return (
    <div>
      <div style={{
        fontSize: 10.5, color: COLORS.stoneDim, textTransform: "uppercase",
        letterSpacing: "0.05em", marginBottom: 4,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 14,
        color: valueColor || COLORS.parchment,
      }}>
        {value}
      </div>
    </div>
  );
}

function AuctionCard({ auction, checked, onToggle, showCheckbox }) {
  return (
    <Card
      style={{
        display: "flex",
        alignItems: "stretch",
        gap: 20,
        padding: 18,
        border: `1px solid ${checked ? COLORS.brassDim : COLORS.hairline}`,
        background: checked ? COLORS.ink3 : COLORS.ink2,
        transition: "border-color .15s ease, background .15s ease",
      }}
    >
      {/* Left column: checkbox stacked above the image, top-left of the card */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, flexShrink: 0 }}>
        {showCheckbox && (
          <input
            type="checkbox"
            checked={checked}
            onChange={() => onToggle(auction)}
            aria-label={`Select ${auction.product}`}
            style={{
              width: 18,
              height: 18,
              accentColor: COLORS.brass,
              cursor: "pointer",
            }}
          />
        )}

        <div
          style={{
            width: 108,
            height: 108,
            flexShrink: 0,
            borderRadius: 2,
            background: `linear-gradient(135deg, ${COLORS.ink3}, ${COLORS.ink})`,
            border: `1px solid ${COLORS.hairline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: COLORS.stoneDim,
          }}
        >
          <ImageOff size={22} />
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 18,
              }}
            >
              {auction.product}
            </div>

            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                color: COLORS.stoneDim,
                marginTop: 4,
              }}
            >
              {auction.auctionId}
            </div>
          </div>

          <Pill tone={auction.side === "BUY" ? "green" : "red"}>
            {auction.side}
          </Pill>
        </div>

        <div
          style={{
            display: "flex",
            gap: 30,
            marginTop: 14,
            paddingTop: 14,
            borderTop: `1px solid ${COLORS.hairline}`,
            flexWrap: "wrap",
          }}
        >
          <Stat
            label="Price"
            value={`₹${auction.price}`}
            valueColor={COLORS.brass}
          />

          <Stat
            label="Quantity"
            value={auction.quantity}
          />

          <Stat
            label="Start Date"
            value={auction.startDate}
          />

          <Stat
            label="End Date"
            value={auction.endDate}
          />

          <Stat
            label="Start Time"
            value={auction.startTime}
          />

          <Stat
            label="End Time"
            value={auction.endTime}
          />
        </div>
      </div>
    </Card>
  );
}

export default function MarketWatch() {

  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("live");
  const { selected, toggleAuction, isSelected, clearSelection } = useAuctionSelection();

  useEffect(() => {
    loadAuctions();
  }, []);

  const loadAuctions = async () => {
    try {
      const data = await getAllAuctions();
      setAuctions(data);
    } catch (error) {
      console.error("Failed to load auctions", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const filteredAuctions = auctions.filter(
    (auction) => getAuctionStatus(auction) === activeTab
  );

  return (
    <div>
      <SectionTitle
        eyebrow="Live prices"
        title="Market Watch"
        desc="Real-time price movement across lots you're tracking."
      />

      {/* Past / Live / Future tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 20,
          borderBottom: `1px solid ${COLORS.hairline}`,
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                background: "transparent",
                border: "none",
                borderBottom: isActive ? `2px solid ${COLORS.brass}` : "2px solid transparent",
                color: isActive ? COLORS.parchment : COLORS.stoneDim,
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                fontWeight: isActive ? 600 : 400,
                padding: "10px 6px",
                marginBottom: -1,
                cursor: "pointer",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {selected.size > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: COLORS.ink3,
            border: `1px solid ${COLORS.brassDim}`,
            padding: "10px 16px",
            marginBottom: 14,
            fontSize: 13.5,
            color: COLORS.parchment,
          }}
        >
          <span>
            <span style={{ color: COLORS.brass, fontFamily: "'IBM Plex Mono', monospace" }}>
              {selected.size}
            </span>{" "}
            lot{selected.size > 1 ? "s" : ""} selected — head to Auction Floor to bid
          </span>
          <button
            onClick={clearSelection}
            style={{
              background: "transparent",
              border: `1px solid ${COLORS.hairline}`,
              color: COLORS.parchment,
              padding: "6px 12px",
              fontSize: 12.5,
              borderRadius: 2,
              cursor: "pointer",
            }}
          >
            Clear selection
          </button>
        </div>
      )}

      {filteredAuctions.length === 0 ? (
        <Card>
          <h3>No {TABS.find((t) => t.key === activeTab)?.label.toLowerCase()} found</h3>
        </Card>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {filteredAuctions.map((auction) => (
            <AuctionCard
              key={auction.auctionId}
              auction={auction}
              checked={isSelected(auction.auctionId)}
              onToggle={toggleAuction}
              showCheckbox={activeTab !== "past"}
            />
          ))}
        </div>
      )}
    </div>
  );
}