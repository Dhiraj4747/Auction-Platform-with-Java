import { COLORS } from "./colors";

export default function Pill({ children, tone = "stone" }) {
  const toneColor = { stone: COLORS.stone, green: COLORS.green, red: COLORS.auctionRed, brass: COLORS.brass }[tone];
  return (
    <span style={{
      fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, color: toneColor,
      border: `1px solid ${COLORS.hairline}`, padding: "3px 8px", borderRadius: 2,
    }}>
      {children}
    </span>
  );
}