import { COLORS } from "./colors";

export default function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, letterSpacing: "0.1em",
        textTransform: "uppercase", color: COLORS.brass, marginBottom: 10,
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{ width: 20, height: 1, background: COLORS.brassDim }} />
        {eyebrow}
      </div>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 26, marginBottom: 6 }}>{title}</h2>
      {desc && <p style={{ color: COLORS.stone, fontSize: 14.5, maxWidth: "50ch" }}>{desc}</p>}
    </div>
  );
}