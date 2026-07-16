import { useState } from "react";
import { COLORS } from "../../colors";
import SectionTitle from "../../Sectiontitle";
import Card from "../../Card";
import { createAuction } from "../../service/AuctionService";
import { useToast } from "../../component/ToastProvider";

const MIN_DURATION_MINUTES = 5;

const initialForm = {
  auctionId: "",
  product: "",
  side: "",
  quantity: "",
  price: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: "",
};

const FIELDS = [
  { key: "auctionId", label: "Auction ID", type: "text", placeholder: "Auction ID", width: 300 },
  { key: "product", label: "Product", type: "text", placeholder: "Product Name", width: 300 },
  { key: "side", label: "Side", type: "select", options: ["BUY", "SELL"], width: 200 },
  { key: "quantity", label: "Quantity", type: "number", placeholder: "Quantity", width: 200 },
  { key: "price", label: "Price", type: "number", placeholder: "Price", width: 210 },
  { key: "startDate", label: "Start date", type: "date", width: 250 },
  { key: "endDate", label: "End date", type: "date", width: 250 },
  { key: "startTime", label: "Start time", type: "time", width: 220 },
  { key: "endTime", label: "End time", type: "time", width: 220 },
];

// Combines a "YYYY-MM-DD" date and "HH:MM" time into a real Date object.
function combineDateTime(dateStr, timeStr) {
  if (!dateStr || !timeStr) return null;
  const d = new Date(`${dateStr}T${timeStr}:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

const now = new Date();
const TODAY_STR = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const NOW_TIME_STR = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

export default function AuctraOrderEntry() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showSuccess, showError } = useToast();

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate() {
    const next = {};
    if (!form.auctionId.trim()) next.auctionId = "Required";
    if (!form.product.trim()) next.product = "Required";
    if (!form.quantity || Number(form.quantity) <= 0) next.quantity = "Must be > 0";
    if (!form.price || Number(form.price) <= 0) next.price = "Must be > 0";
    if (!form.startDate) next.startDate = "Required";
    if (!form.endDate) next.endDate = "Required";
    if (!form.startTime) next.startTime = "Required";
    if (!form.endTime) next.endTime = "Required";

    // Block a start date/time that's already in the past.
    if (!next.startDate && !next.startTime) {
      const startDT = combineDateTime(form.startDate, form.startTime);
      if (startDT && startDT.getTime() < Date.now()) {
        next.startDate = next.startDate || "Can't be in the past";
        next.startTime = next.startTime || "Can't be in the past";
      }
    }

    if (!next.endDate && form.startDate && form.endDate < form.startDate) {
      next.endDate = "Before start date";
    }

    // Enforce a minimum auction duration once both ends are otherwise valid.
    if (!next.startDate && !next.startTime && !next.endDate && !next.endTime) {
      const startDT = combineDateTime(form.startDate, form.startTime);
      const endDT = combineDateTime(form.endDate, form.endTime);
      if (startDT && endDT) {
        const diffMinutes = (endDT.getTime() - startDT.getTime()) / 60000;
        if (diffMinutes < MIN_DURATION_MINUTES) {
          next.endTime = `Auction must run at least ${MIN_DURATION_MINUTES} minutes`;
        }
      }
    }

    return next;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      showError("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await createAuction(form);

      setSubmitted(true);
      showSuccess("Auction created successfully.");

      console.log(response.data ?? response);

      setForm(initialForm);
    } catch (error) {
      console.error(error);

      if (error.response) {
        showError(
          typeof error.response.data === "string"
            ? error.response.data
            : "Unable to create auction."
        );
      } else {
        showError("Unable to connect to server.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fieldWrapStyle = (width) => ({ width, flexShrink: 0, display: "flex", flexDirection: "column" });
  const labelStyle = {
    fontSize: 11, color: COLORS.stoneDim, textTransform: "uppercase",
    letterSpacing: "0.05em", marginBottom: 7,
  };
  const inputStyle = (hasError) => ({
    width: "100%", background: COLORS.ink,
    border: `1px solid ${hasError ? COLORS.auctionRed : COLORS.hairline}`,
    color: COLORS.parchment, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13.5,
    padding: "11px 12px", borderRadius: 2, outline: "none", colorScheme: "dark",
  });
  const errorStyle = { color: COLORS.auctionRed, fontSize: 11, marginTop: 5 };

  // Works out the min= constraint for date/time inputs so the browser's
  // own picker refuses to offer past values in the first place.
  function getMinForField(key) {
    if (key === "startDate") return TODAY_STR;
    if (key === "endDate") return form.startDate || TODAY_STR;
    if (key === "startTime" && form.startDate === TODAY_STR) return NOW_TIME_STR;
    if (key === "endTime" && form.endDate && form.endDate === form.startDate && form.startTime) {
      return form.startTime;
    }
    return undefined;
  }

  return (
    <div style={{
      minHeight: 560, width: "100%", background: COLORS.ink, color: COLORS.parchment,
      fontFamily: "Inter, sans-serif", padding: "48px 40px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, letterSpacing: "0.1em",
        textTransform: "uppercase", color: COLORS.brass, marginBottom: 10,
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{ width: 20, height: 1, background: COLORS.brassDim }} />
        Place an order
      </div>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 26, marginBottom: 6 }}>
        Order Entry
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{
          display: "flex", flexWrap: "wrap", gap: 50, alignItems: "flex-start",
          background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`, padding: "24px 24px 20px",
        }}>
          {FIELDS.map((f) => (
            <div key={f.key} style={fieldWrapStyle(f.width)}>
              <label htmlFor={f.key} style={labelStyle}>{f.label}</label>

              {f.type === "select" ? (
                <select
                  id={f.key}
                  value={form[f.key]}
                  onChange={(e) => update(f.key, e.target.value)}
                  style={{
                    ...inputStyle(false),
                    cursor: "pointer",
                    color: form.side === "BUY" ? COLORS.green : COLORS.auctionRed,
                    fontWeight: 600,
                  }}
                >
                  {f.options.map((o) => (
                    <option key={o} value={o} style={{ background: COLORS.ink, color: COLORS.parchment }}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={f.key}
                  type={f.type}
                  value={form[f.key]}
                  placeholder={f.placeholder}
                  onChange={(e) => update(f.key, e.target.value)}
                  style={inputStyle(!!errors[f.key])}
                  min={f.type === "number" ? 0 : getMinForField(f.key)}
                />
              )}
              {errors[f.key] && <div style={errorStyle}>{errors[f.key]}</div>}
            </div>
          ))}

          <div style={{ flexShrink: 0, alignSelf: "flex-end" }}>
            <button
              type="submit"
              disabled={submitting}
              style={{
                background: form.side === "BUY" ? COLORS.green : COLORS.auctionRed,
                color: COLORS.ink, border: "none", padding: "12px 26px",
                fontSize: 14.5, fontWeight: 600, borderRadius: 2,
                cursor: submitting ? "default" : "pointer", whiteSpace: "nowrap",
              }}
            >
              {submitting ? "Submitting…" : `Submit ${form.side || "order"}`}
            </button>
          </div>
        </div>
      </form>

      {submitted && (
        <div style={{
          marginTop: 20, background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`,
          padding: "16px 20px", display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: COLORS.green, flexShrink: 0 }} />
          <span style={{ fontSize: 14 }}>Auction created successfully.</span>
        </div>
      )}

      <style>{`
        input::placeholder { color: ${COLORS.stoneDim}; }
        input:focus, select:focus { border-color: ${COLORS.brassDim} !important; }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator { filter: invert(0.6); cursor: pointer; }
      `}</style>
    </div>
  );
}