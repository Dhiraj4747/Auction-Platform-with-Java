import { COLORS } from "./colors";

export default function Card({ children, style }) {
  return (
    <div style={{ background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`, padding: 22, ...style }}>
      {children}
    </div>
  );
}