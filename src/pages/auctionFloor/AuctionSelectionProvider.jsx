import { createContext, useContext, useState, useEffect } from "react";

const STORAGE_KEY = "auctra:selectedAuctions";
const EXPIRY_CHECK_INTERVAL = 30 * 1000; // re-check every 30s

/**
 * Works out when a given auction actually closes, as a real timestamp,
 * so we know when to drop it from the floor automatically.
 *
 * Tries, in order:
 *  1. auction.endDateTime — a single ISO string, if your API ever sends one
 *  2. auction.endDate + auction.endTime — combined
 *  3. auction.endTime only — assumed to be today
 *
 * Handles both "15:30:00" and "3:30 PM" style time strings.
 */
function getEndTimestamp(auction) {
  if (auction.endDateTime) {
    const t = new Date(auction.endDateTime).getTime();
    if (!Number.isNaN(t)) return t;
  }

  const datePart = auction.endDate || new Date().toISOString().slice(0, 10);
  let timePart = auction.endTime || "23:59:59";

  const ampmMatch = String(timePart).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (ampmMatch) {
    let [, h, m, ap] = ampmMatch;
    h = parseInt(h, 10);
    if (/pm/i.test(ap) && h !== 12) h += 12;
    if (/am/i.test(ap) && h === 12) h = 0;
    timePart = `${String(h).padStart(2, "0")}:${m}:00`;
  } else if (/^\d{1,2}:\d{2}$/.test(timePart)) {
    timePart = `${timePart}:00`;
  }

  const composed = new Date(`${datePart}T${timePart}`);
  const t = composed.getTime();
  // If we genuinely can't parse it, don't silently drop the lot —
  // treat it as not-yet-expired so it stays visible.
  return Number.isNaN(t) ? Infinity : t;
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Map();
    const entries = JSON.parse(raw); // array of [id, auction] pairs
    const now = Date.now();
    const stillOpen = entries.filter(([, auction]) => getEndTimestamp(auction) > now);
    return new Map(stillOpen);
  } catch {
    return new Map();
  }
}

const AuctionSelectionContext = createContext(null);

export function AuctionSelectionProvider({ children }) {
  // Lazy initializer: reads localStorage once, and already filters out
  // anything whose auction has ended, so a refresh right after closing
  // doesn't briefly flash an expired lot.
  const [selected, setSelected] = useState(loadFromStorage);

  // Persist on every change. This is what survives refresh — and logout,
  // since logout only clears the "token"/"userId" keys, not this one.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(selected.entries())));
  }, [selected]);

  // While the app is open, periodically drop any lot whose end time has
  // now passed, so Auction Floor updates live without needing a refresh.
  useEffect(() => {
    const interval = setInterval(() => {
      setSelected((prev) => {
        const now = Date.now();
        let changed = false;
        const next = new Map();
        prev.forEach((auction, id) => {
          if (getEndTimestamp(auction) > now) {
            next.set(id, auction);
          } else {
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    }, EXPIRY_CHECK_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const toggleAuction = (auction) => {
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(auction.auctionId))
    next.delete(auction.auctionId);
else
    next.set(auction.auctionId, auction);
      return next;
    });
  };

 const removeAuction = (auctionId) => {
  setSelected((prev) => {
    const next = new Map(prev);
    next.delete(auctionId);
    return next;
  });
};

  const clearSelection = () => setSelected(new Map());
  const isSelected = (auctionId) => selected.has(auctionId);

  return (
    <AuctionSelectionContext.Provider
      value={{ selected, toggleAuction, removeAuction, clearSelection, isSelected }}
    >
      {children}
    </AuctionSelectionContext.Provider>
  );
}

export function useAuctionSelection() {
  const ctx = useContext(AuctionSelectionContext);
  if (!ctx) {
    throw new Error("useAuctionSelection must be used within an AuctionSelectionProvider");
  }
  return ctx;
}