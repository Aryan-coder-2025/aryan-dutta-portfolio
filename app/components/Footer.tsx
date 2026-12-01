export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        borderTop: "1px solid var(--border)",
        padding: "2rem clamp(1rem,5vw,3rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.72rem",
          color: "var(--dim)",
          letterSpacing: "0.04em",
        }}
      >
        © {new Date().getFullYear()} Aryan Dutta · Built with Next.js + Tailwind · Deploy on Vercel
      </div>

      <div
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.68rem",
          color: "var(--muted)",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--green)",
            boxShadow: "0 0 5px var(--green)",
            display: "inline-block",
          }}
        />
        Available for opportunities
      </div>
    </footer>
  );
}
