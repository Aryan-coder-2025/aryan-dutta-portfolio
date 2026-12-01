"use client";
import { useRef } from "react";
import { skills } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealOnScroll(sectionRef, ".fade-s", "visible-s", 0.05);

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ padding: "5rem clamp(1rem,5vw,3rem)", maxWidth: 1200, margin: "0 auto" }}
    >
      <div className="fade-s" style={{ transition: "opacity 0.6s, transform 0.6s" }}>
        <SectionLabel>02 Skills & Tools</SectionLabel>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(1.8rem,3vw,2.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "2.5rem",
          }}
        >
          Tech Stack
        </h2>
      </div>

      <div
        className="fade-s"
        style={{
          transition: "opacity 0.6s 0.15s, transform 0.6s 0.15s",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {skills.map((block) => (
          <div
            key={block.category}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "1.5rem",
              borderRadius: 2,
              transition: "border-color 0.25s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border2)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
          >
            {/* Category header */}
            <div
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              {block.category}
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            </div>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {block.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: "0.75rem",
                    padding: "0.32rem 0.75rem",
                    background: "var(--surface2)",
                    border: block.highlight
                      ? "1px solid rgba(245,158,11,0.25)"
                      : "1px solid var(--border2)",
                    borderRadius: 2,
                    color: block.highlight ? "var(--amber)" : "var(--text)",
                    fontFamily: "var(--font-dm-mono)",
                    cursor: "default",
                    transition: "border-color 0.2s, background 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = block.highlight
                      ? "var(--amber)"
                      : "var(--accent)";
                    (e.currentTarget as HTMLElement).style.background = block.highlight
                      ? "rgba(245,158,11,0.07)"
                      : "rgba(59,130,246,0.07)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = block.highlight
                      ? "rgba(245,158,11,0.25)"
                      : "var(--border2)";
                    (e.currentTarget as HTMLElement).style.background = "var(--surface2)";
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.7rem",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "var(--accent)",
        marginBottom: "1rem",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      <span style={{ color: "var(--dim)" }}>{"//"}</span>
      {children}
    </div>
  );
}
