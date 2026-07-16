import api from "../../service/api";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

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
  green: "#8FAE71",
  hairline: "rgba(244,240,230,0.12)",
};

const ROLES = ["USER", "ADMIN"];

const STATES = [
  "Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "Telangana",
  "Uttar Pradesh", "Rajasthan", "West Bengal", "Madhya Pradesh", "Kerala",
  "Punjab", "Haryana", "Bihar", "Delhi", "Andhra Pradesh", "Goa",
];

export default function RegisterPage() {
    const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "USER",
    phone: "",
    address: "",
    state: "",
    district: "",
    taluka: "",
  });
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

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter the client name.";
    if (!form.email.trim()) next.email = "Enter an email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "That email doesn't look right.";
    if (!form.phone.trim()) next.phone = "Enter a phone number.";
    else if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "")))
      next.phone = "Enter a 10-digit phone number.";
    if (!form.address.trim()) next.address = "Enter the street address.";
    if (!form.state) next.state = "Select a state.";
    if (!form.district.trim()) next.district = "Enter the district.";
    if (!form.taluka.trim()) next.taluka = "Enter the taluka.";
    return next;
  }

const handleSubmit = async (e) => {
    e.preventDefault();

    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
        return;
    }

    setSubmitting(true);

    try {

        const user = {
            name: form.name,
            email: form.email,
            role: form.role,
            phone: form.phone,
            address: `${form.address}, ${form.taluka}, ${form.district}, ${form.state}`
        };

        const response = await api.post("/users/add", user);

        console.log(response.data);

        setSubmitted(true);

    } catch (error) {

        console.error(error);

        alert("Registration Failed");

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
  });

  const labelStyle = {
    display: "block",
    fontSize: 13,
    color: COLORS.stone,
    marginBottom: 8,
  };

  const errorStyle = { color: COLORS.auctionRed, fontSize: 12.5, marginTop: 6 };

  const sectionHeadStyle = {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11.5,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: COLORS.brass,
    marginBottom: 18,
    display: "flex",
    alignItems: "center",
    gap: 10,
  };

  return (
    <div
      style={{
        minHeight: 720,
        width: "100%",
        background: COLORS.ink,
        color: COLORS.parchment,
        fontFamily: "Inter, sans-serif",
        display: "flex",
        justifyContent: "center",
        padding: "56px 24px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
          <span
            style={{
              width: 11,
              height: 11,
              background: COLORS.brass,
              transform: "rotate(45deg)",
              display: "inline-block",
            }}
          />
          <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 21 }}>
            Auctra
          </span>
        </div>

        {submitted ? (
          <div
            style={{
              background: COLORS.ink2,
              border: `1px solid ${COLORS.hairline}`,
              padding: 40,
            }}
          >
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
                      ✅ Registration Successful
            </div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 26, marginBottom: 12 }}>
              {form.name} is successfully registerd.
            </h2>
           
            <pre
              style={{
                background: COLORS.ink,
                border: `1px solid ${COLORS.hairline}`,
                padding: "16px 18px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12.5,
                lineHeight: 1.7,
                color: COLORS.stone,
                overflowX: "auto",
                marginBottom: 24,
              }}
            >

            </pre>
            <button
            onClick={() => navigate("/login")}
            style={{
            background: COLORS.brass,
            border: "none",
            color: COLORS.ink,
            padding: "12px 20px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            borderRadius: 2,
            marginTop: 20,
        }}
>
         Proceed to Login
        </button>
          </div>
        ) : (
          <>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 28, marginBottom: 8 }}>
              Register a client
            </h2>
            <p style={{ color: COLORS.stone, fontSize: 14.5, marginBottom: 36 }}>
              Client details and location are kept as two separate sections
              below.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              {/* Section 1: Client details */}
              <div
                style={{
                  background: COLORS.ink2,
                  border: `1px solid ${COLORS.hairline}`,
                  padding: 28,
                  marginBottom: 22,
                }}
              >
                <div style={sectionHeadStyle}>
                  <span style={{ width: 20, height: 1, background: COLORS.brassDim }} />
                  Client details
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label htmlFor="name" style={labelStyle}>Client name</label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Tanmay Patil"
                    style={inputStyle(!!errors.name)}
                  />
                  {errors.name && <div style={errorStyle}>{errors.name}</div>}
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label htmlFor="email" style={labelStyle}>Email ID</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="name@email.com"
                    style={inputStyle(!!errors.email)}
                  />
                  {errors.email && <div style={errorStyle}>{errors.email}</div>}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label htmlFor="role" style={labelStyle}>Role</label>
                    <select
                      id="role"
                      value={form.role}
                      onChange={(e) => update("role", e.target.value)}
                      style={{ ...inputStyle(false), cursor: "pointer" }}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r} style={{ background: COLORS.ink }}>
                          {r.charAt(0) + r.slice(1).toLowerCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="phone" style={labelStyle}>Phone number</label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
                      placeholder="9876543210"
                      style={inputStyle(!!errors.phone)}
                    />
                    {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
                  </div>
                </div>
              </div>

              {/* Section 2: Address details */}
              <div
                style={{
                  background: COLORS.ink2,
                  border: `1px solid ${COLORS.hairline}`,
                  padding: 28,
                  marginBottom: 28,
                }}
              >
                <div style={sectionHeadStyle}>
                  <span style={{ width: 20, height: 1, background: COLORS.brassDim }} />
                  Address details
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label htmlFor="address" style={labelStyle}>Address</label>
                  <input
                    id="address"
                    type="text"
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="House no, street, area"
                    style={inputStyle(!!errors.address)}
                  />
                  {errors.address && <div style={errorStyle}>{errors.address}</div>}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label htmlFor="state" style={labelStyle}>State</label>
                    <select
                      id="state"
                      value={form.state}
                      onChange={(e) => update("state", e.target.value)}
                      style={{ ...inputStyle(!!errors.state), cursor: "pointer" }}
                    >
                      <option value="" style={{ background: COLORS.ink }}>Select state</option>
                      {STATES.map((s) => (
                        <option key={s} value={s} style={{ background: COLORS.ink }}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.state && <div style={errorStyle}>{errors.state}</div>}
                  </div>
                  <div>
                    <label htmlFor="district" style={labelStyle}>District</label>
                    <input
                      id="district"
                      type="text"
                      value={form.district}
                      onChange={(e) => update("district", e.target.value)}
                      placeholder="e.g. Mumbai Suburban"
                      style={inputStyle(!!errors.district)}
                    />
                    {errors.district && <div style={errorStyle}>{errors.district}</div>}
                  </div>
                </div>

                <div>
                  <label htmlFor="taluka" style={labelStyle}>Taluka</label>
                  <input
                    id="taluka"
                    type="text"
                    value={form.taluka}
                    onChange={(e) => update("taluka", e.target.value)}
                    placeholder="e.g. Andheri"
                    style={inputStyle(!!errors.taluka)}
                  />
                  {errors.taluka && <div style={errorStyle}>{errors.taluka}</div>}
                </div>
              </div>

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
                }}
              >
                {submitting ? "Registering…" : "Register client"}
              </button>
            </form>
          </>
        )}
      </div>

      <style>{`
        input::placeholder { color: ${COLORS.stoneDim}; }
        input:focus, select:focus { border-color: ${COLORS.brassDim} !important; }
      `}</style>
    </div>
  );
}