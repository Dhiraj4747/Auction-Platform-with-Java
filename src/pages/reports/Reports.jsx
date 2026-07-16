import { useState, useMemo, useEffect } from "react";

import { COLORS } from "../../colors";
import Card from "../../Card";
import SectionTitle from "../../Sectiontitle";
import Pill from "../../Pill";
import api from "../../service/api";

// Placeholder data — replace with your real order-book / trade-book API calls.




const SCREENS = [
  { key: "order", label: "Order Book" },
  { key: "trade", label: "Trade Book" },
];

const ORDER_BOOK_COLUMNS = [
  { key: "auctionId", label: "Auction ID" },
  { key: "createdAt", label: "Order Date" },
  { key: "orderType", label: "Order Type" },
  { key: "quantity", label: "Qty" },
  { key: "price", label: "Price" },
];

const ORDER_BOOK_GRID =
  "1.3fr 1.8fr 0.8fr 0.8fr 1fr";

const TRADE_BOOK_COLUMNS = [
  { key: "auctionId", label: "Auction ID" },
  { key: "startDate", label: "Start Date" },
  { key: "endDate", label: "End Date" },
  { key: "orderUser", label: "Order User" },
  { key: "bidder", label: "Bidder" },
  { key: "qty", label: "Qty" },
  { key: "price", label: "Price" },
  { key: "rank", label: "Rank" },
];
const TRADE_BOOK_GRID = "1.1fr 1fr 1fr 1.1fr 1.1fr 0.6fr 0.9fr 0.6fr";

function rankStyle(rank) {
  if (rank === 1) return { color: COLORS.brass, fontWeight: 600 };
  if (rank === 2) return { color: COLORS.parchment, fontWeight: 500 };
  if (rank === 3) return { color: "#B08968", fontWeight: 500 }; // bronze-ish
  return { color: COLORS.stoneDim };
}

export default function Reports() {




  const [orderRows, setOrderRows] = useState([]);
  const [tradeRows, setTradeRows] = useState([]);

  const [activeScreen, setActiveScreen] = useState("order");
  const [auctionId, setAuctionId] = useState("");
  const [auctionDate, setAuctionDate] = useState("");
  const [userId, setUserId] = useState("");

    useEffect(() => {
    loadOrderBook();
    }, []);

    const loadOrderBook = async () => {
    try {
        const response = await api.get("/bid/my-orders");
        setOrderRows(response.data);
    } catch (error) {
        console.error("Failed to load Order Book", error);
    }
    };

  const isOrderBook = activeScreen === "order";
  const sourceRows = isOrderBook ? orderRows : tradeRows;
  const columns = isOrderBook ? ORDER_BOOK_COLUMNS : TRADE_BOOK_COLUMNS;
  const gridTemplate = isOrderBook ? ORDER_BOOK_GRID : TRADE_BOOK_GRID;

  // Auction ID dropdown options, built from whichever book is active.
  const auctionIdOptions = useMemo(() => {
    const unique = Array.from(new Set(sourceRows.map((r) => r.auctionId)));
    return unique.sort();
  }, [sourceRows]);

  const filteredRows = useMemo(() => {
    return sourceRows.filter((row) => {
      if (auctionId && row.auctionId !== auctionId) return false;

      if (auctionDate && row.startDate !== auctionDate && row.endDate !== auctionDate) {
        return false;
      }

      if (userId.trim()) {
        const needle = userId.trim().toLowerCase();
        const matchesUser = isOrderBook
          ? row.orderUser.toLowerCase().includes(needle)
          : row.orderUser.toLowerCase().includes(needle) ||
            row.bidder.toLowerCase().includes(needle);
        if (!matchesUser) return false;
      }

      return true;
    });
  }, [sourceRows, auctionId, auctionDate, userId, isOrderBook]);

  function handleReset() {
    setAuctionId("");
    setAuctionDate("");
    setUserId("");
  }

  function handleScreenChange(key) {
    setActiveScreen(key);
    setAuctionId(""); // auction IDs differ per book, so clear the selection
  }

  const labelStyle = {
    fontSize: 11, color: COLORS.stoneDim, textTransform: "uppercase",
    letterSpacing: "0.05em", marginBottom: 7, display: "block",
  };
  const inputStyle = {
    width: "100%", background: COLORS.ink, border: `1px solid ${COLORS.hairline}`,
    color: COLORS.parchment, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13.5,
    padding: "11px 12px", borderRadius: 2, outline: "none", colorScheme: "dark",
  };

  return (
    <div>
      <SectionTitle
        eyebrow="Performance"
        title="Reports"
        desc="Search open orders and matched trades by auction, date, or user."
      />

      {/* Order Book / Trade Book tabs */}
      <div style={{
        display: "flex", gap: 8, marginBottom: 20,
        borderBottom: `1px solid ${COLORS.hairline}`,
      }}>
        {SCREENS.map((screen) => {
          const isActive = activeScreen === screen.key;
          return (
            <button
              key={screen.key}
              onClick={() => handleScreenChange(screen.key)}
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
              {screen.label}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-end",
        background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`,
        padding: "22px 24px", marginBottom: 20,
      }}>
        <div style={{ width: 220 }}>
          <label style={labelStyle}>Auction ID</label>
          <select
            value={auctionId}
            onChange={(e) => setAuctionId(e.target.value)}
            style={{ ...inputStyle, cursor: "pointer" }}
          >
            <option value="" style={{ background: COLORS.ink }}>All auctions</option>
            {auctionIdOptions.map((id) => (
              <option key={id} value={id} style={{ background: COLORS.ink }}>
                {id}
              </option>
            ))}
          </select>
        </div>

        <div style={{ width: 200 }}>
          <label style={labelStyle}>Auction Date</label>
          <input
            type="date"
            value={auctionDate}
            onChange={(e) => setAuctionDate(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ width: 220 }}>
          <label style={labelStyle}>User ID</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="e.g. tanmay.patil"
            style={inputStyle}
          />
        </div>

        <button
          onClick={handleReset}
          style={{
            background: "transparent", border: `1px solid ${COLORS.hairline}`,
            color: COLORS.parchment, padding: "11px 18px", fontSize: 13.5,
            borderRadius: 2, cursor: "pointer",
          }}
        >
          Clear filters
        </button>
      </div>

      {/* Results grid */}
      <Card style={{ padding: 0 }}>
        <div style={{
          display: "grid", gridTemplateColumns: gridTemplate,
          padding: "14px 22px", fontSize: 11.5, color: COLORS.stoneDim,
          textTransform: "uppercase", letterSpacing: "0.04em",
          borderBottom: `1px solid ${COLORS.hairline}`,
        }}>
          {columns.map((col) => (
            <span key={col.key}>{col.label}</span>
          ))}
        </div>

        {filteredRows.length === 0 ? (
          <div style={{ padding: "32px 22px", color: COLORS.stone, fontSize: 14 }}>
            No results match these filters.
          </div>
        ) : (
          filteredRows.map((row, i) => (
            <div
              key={`${row.auctionId}-${i}`}
              style={{
                display: "grid", gridTemplateColumns: gridTemplate,
                padding: "14px 22px", alignItems: "center",
                borderBottom: i < filteredRows.length - 1 ? `1px solid ${COLORS.hairline}` : "none",
                fontSize: 13.5,
              }}
            >
              <span
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12.5,
        color: COLORS.stoneDim,
      }}
    >
      {row.auctionId}
    </span>

    <span
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12.5,
      }}
    >
      {new Date(row.createdAt).toLocaleString()}
    </span>

    <span>
      <Pill tone="green">AO</Pill>
    </span>

    <span
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
      }}
    >
      {row.quantity}
    </span>

    <span
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        color: COLORS.brass,
      }}
    >
      ₹{row.price}
    </span>
                </div>
              ))
            )}
          </Card>
        </div>
      );
    }