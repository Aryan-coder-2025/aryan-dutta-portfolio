export default function Divider() {
  return (
    <div
      style={{
        height: 1,
        background: "linear-gradient(90deg, transparent, var(--border2), transparent)",
        margin: "0 clamp(1rem,5vw,3rem)",
      }}
    />
  );
}
