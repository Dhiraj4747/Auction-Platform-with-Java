import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const TOAST_COLORS = {
  success: "#8FAE71",
  error: "#B3432F",
  ink2: "#1B1F29",
  parchment: "#F4F0E6",
};

const ToastContext = createContext(null);

let idCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  // type: "success" | "error". duration in ms, defaults to 2 seconds.
  const showToast = useCallback((message, type = "success", duration = 2000) => {
    const id = ++idCounter;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const showSuccess = useCallback((message, duration) => showToast(message, "success", duration), [showToast]);
  const showError = useCallback((message, duration) => showToast(message, "error", duration), [showToast]);

  return (
    <ToastContext.Provider value={{ showToast, showSuccess, showError }}>
      {children}

      <div
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          pointerEvents: "none",
        }}
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} />
        ))}
      </div>

      <style>{`
        @keyframes auctra-toast-in {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast }) {
  const isSuccess = toast.type === "success";
  const Icon = isSuccess ? CheckCircle2 : XCircle;
  const color = isSuccess ? TOAST_COLORS.success : TOAST_COLORS.error;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: TOAST_COLORS.ink2,
        border: `1px solid ${color}`,
        borderLeft: `4px solid ${color}`,
        color: TOAST_COLORS.parchment,
        padding: "12px 16px",
        borderRadius: 2,
        minWidth: 240,
        maxWidth: 360,
        boxShadow: "0 10px 30px rgba(0,0,0,.35)",
        fontFamily: "Inter, sans-serif",
        fontSize: 13.5,
        animation: "auctra-toast-in .2s ease",
        pointerEvents: "auto",
      }}
    >
      <Icon size={18} color={color} style={{ flexShrink: 0 }} />
      <span>{toast.message}</span>
    </div>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}