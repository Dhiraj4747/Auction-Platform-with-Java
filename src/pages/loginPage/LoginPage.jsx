import { useState, useEffect } from "react";
import { useNavigate , Link} from "react-router-dom";
import api from "../../service/api";
import { useToast } from "../../component/ToastProvider";



const COLORS = {
  ink: "#12141B",
  ink2: "#1B1F29",
  ink3: "#242938",
  parchment: "#F4F0E6",
  stone: "#9A9CA5",
  stoneDim: "#6A6C76",
  brass: "#C9A24B",
  brassHover: "#DCB35E",
  brassDim: "#9A7C39",
  auctionRed: "#B3432F",
  hairline: "rgba(244,240,230,0.12)",
};

const bids = [
  { name: "Corona No. 4", lot: "LOT 0142", price: "$1,240" },
  { name: "Speedmaster Pro", lot: "LOT 0088", price: "$6,850" },
  { name: "ES-335 Reissue", lot: "LOT 0097", price: "$9,400" },
];

export default function AuctraLogin() {
    const navigate = useNavigate();
    const { showToast } = useToast();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

function validate() {
  const next = {};

  if (!userId.trim()) {
    next.userId = "Enter your User ID.";
  }

  if (!password.trim()) {
    next.password = "Enter your password.";
  }

  return next;
}

const handleSubmit = async (e) => {
  e.preventDefault();

  const next = validate();
  setErrors(next);

  if (Object.keys(next).length > 0) return;

  setSubmitting(true);

  try {
    const loginData = {
      userId,
      password,
    };

    const response = await api.post("/auth/login", loginData);

    // Login Success
    localStorage.setItem("token", response.data);
    localStorage.setItem("userId", userId);

    showToast("Login successful!", "success");

    navigate("/dashboard");

  } catch (error) {

    console.log(error);

    if (error.response) {
      showToast(
        typeof error.response.data === "string"
          ? error.response.data
          : "Invalid User ID or password.",
        "error"
      );
    } else {
      showToast("Unable to connect to server.", "error");
    }

    return;   // Stop here if login fails

  } finally {
    setSubmitting(false);
  }
};

  const inputStyle = (hasError) => ({
    width: "100%",
    background: COLORS.ink,
    border: `1px solid ${hasError ? COLORS.auctionRed : COLORS.hairline}`,
    color: COLORS.parchment,
    fontFamily: "Inter, sans-serif",
    fontSize: 15,
    padding: "13px 14px",
    borderRadius: 2,
    outline: "none",
    transition: "border-color .15s ease",
  });

  return (
    <div
      style={{
        minHeight: 640,
        width: "100%",
        background: COLORS.ink,
        color: COLORS.parchment,
        fontFamily: "Inter, sans-serif",
        display: "grid",
        gridTemplateColumns: "1.05fr 1fr",
      }}
    >
      {/* Left branding panel */}
      <div
        style={{
          padding: "56px 48px",
          borderRight: `1px solid ${COLORS.hairline}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: COLORS.ink2,
        }}
        className="auctra-left-panel"
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 11,
                height: 11,
                background: COLORS.brass,
                transform: "rotate(45deg)",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: "'Fraunces', serif",
                fontWeight: 600,
                fontSize: 21,
              }}
            >
              Auctra
            </span>
          </div>

          <div
            style={{
              marginTop: 72,
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: COLORS.brass,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ width: 24, height: 1, background: COLORS.brassDim }} />
            Welcome back
          </div>
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 500,
              fontSize: 36,
              lineHeight: 1.12,
              marginTop: 20,
              maxWidth: "11ch",
            }}
          >
            Your next lot is waiting.
          </h1>
          <p
            style={{
              marginTop: 18,
              color: COLORS.stone,
              fontSize: 15,
              lineHeight: 1.65,
              maxWidth: "34ch",
            }}
          >
            Sign in to track lots you're watching, place live bids, and pick up
            where you left off.
          </p>
        </div>

        <div>
          <div
            style={{
              fontSize: 11,
              color: COLORS.stoneDim,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 14,
            }}
          >
            Closing soon
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {bids.map((b, i) => (
              <div
                key={b.lot}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "13px 0",
                  borderTop: i === 0 ? `1px solid ${COLORS.hairline}` : "none",
                  borderBottom: `1px solid ${COLORS.hairline}`,
                }}
              >
                <div>
                  <div style={{ fontSize: 14 }}>{b.name}</div>
                  <div
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11,
                      color: COLORS.stoneDim,
                      marginTop: 2,
                    }}
                  >
                    {b.lot}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 14,
                    color: COLORS.brass,
                  }}
                >
                  {b.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 40px",
        }}
      >
        <div style={{ width: "100%", maxWidth: 380 }}>
          {submitted ? (
            <div>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12,
                  color: COLORS.brass,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                Signed in
              </div>
              <h2
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 500,
                  fontSize: 26,
                  marginBottom: 12,
                }}
              >
                Good to see you back.
              </h2>
              <p style={{ color: COLORS.stone, fontSize: 14.5, lineHeight: 1.6 }}>
                This is a design preview — no account was actually created or
                signed in. Wire this form up to your auth service to go live.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setUserId("");
                  setPassword("");
                }}
                style={{
                  marginTop: 24,
                  background: "transparent",
                  border: `1px solid ${COLORS.hairline}`,
                  color: COLORS.parchment,
                  padding: "12px 20px",
                  fontSize: 14,
                  cursor: "pointer",
                  borderRadius: 2,
                }}
              >
                Back to sign in
              </button>
            </div>
          ) : (
            <>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12,
                  color: COLORS.stoneDim,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                Log in
              </div>
              <h2
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 500,
                  fontSize: 28,
                  marginBottom: 8,
                }}
              >
                Enter the room
              </h2>
              <p style={{ color: COLORS.stone, fontSize: 14.5, marginBottom: 32 }}>
                New to Auctra?{" "}
               <Link
                to="/register"
                style={{
                  color: COLORS.brass,
                  borderBottom: `1px solid ${COLORS.brassDim}`,
                  paddingBottom: 1,
                  textDecoration: "none",
                }}
              >
                Create an account
              </Link>
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: 18 }}>
                  <label
                    htmlFor="userId"
                    style={{
                      display: "block",
                      fontSize: 13,
                      color: COLORS.stone,
                      marginBottom: 8,
                    }}
                  >
                    User ID
                  </label>

                  <input
                    id="userId"
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="Enter your User ID"
                    style={inputStyle(!!errors.userId)}
                    aria-invalid={!!errors.userId}
                    aria-describedby={errors.userId ? "userId-error" : undefined}
                  />

                  {errors.userId && (
                    <div
                      id="userId-error"
                      style={{
                        color: COLORS.auctionRed,
                        fontSize: 12.5,
                        marginTop: 6,
                      }}
                    >
                      {errors.userId}
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <label htmlFor="password" style={{ fontSize: 13, color: COLORS.stone }}>
                      Password
                    </label>
                    <a href="#forgot" style={{ fontSize: 12.5, color: COLORS.stoneDim }}>
                      Forgot password?
                    </a>
                  </div>
                  <div style={{ position: "relative" }}>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      style={{ ...inputStyle(!!errors.password), paddingRight: 64 }}
                      aria-invalid={!!errors.password}
                      aria-describedby={errors.password ? "password-error" : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      style={{
                        position: "absolute",
                        right: 10,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "transparent",
                        border: "none",
                        color: COLORS.stoneDim,
                        fontSize: 12,
                        cursor: "pointer",
                        padding: "4px 6px",
                      }}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  {errors.password && (
                    <div
                      id="password-error"
                      style={{
                        color: COLORS.auctionRed,
                        fontSize: 12.5,
                        marginTop: 6,
                      }}
                    >
                      {errors.password}
                    </div>
                  )}
                </div>

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    fontSize: 13.5,
                    color: COLORS.stone,
                    marginTop: 18,
                    marginBottom: 28,
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    style={{ accentColor: COLORS.brass, width: 15, height: 15 }}
                  />
                  Keep me signed in
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    width: "100%",
                    background: submitting ? COLORS.brassDim : COLORS.brass,
                    color: COLORS.ink,
                    border: "none",
                    padding: "14px 20px",
                    fontSize: 15,
                    fontWeight: 600,
                    borderRadius: 2,
                    cursor: submitting ? "default" : "pointer",
                    transition: "background .18s ease",
                  }}
                >
                  {submitting ? "Signing in…" : "Log in"}
                </button>
              </form>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  margin: "28px 0",
                }}
              >
                {/* <div style={{ flex: 1, height: 1, background: COLORS.hairline }} />
                <span style={{ fontSize: 12, color: COLORS.stoneDim }}>or</span>
                <div style={{ flex: 1, height: 1, background: COLORS.hairline }} /> */}
              </div>

              {/* <button
                type="button"
                style={{
                  width: "100%",
                  background: "transparent",
                  border: `1px solid ${COLORS.hairline}`,
                  color: COLORS.parchment,
                  padding: "13px 20px",
                  fontSize: 14.5,
                  borderRadius: 2,
                  cursor: "pointer",
                }}
              >
                Continue with Google
              </button> */}
            </>
          )}
        </div>
      </div>

      <style>{`
        input::placeholder { color: ${COLORS.stoneDim}; }
        input:focus { border-color: ${COLORS.brassDim} !important; }
        @media (max-width: 760px) {
          .auctra-left-panel { display: none; }
        }
      `}</style>
    </div>
  );
}