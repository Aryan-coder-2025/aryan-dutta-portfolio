"use client";
import { useRef } from "react";
import { stats, education, languages, profiles, personal } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const langColors: Record<string, { bg: string; border: string; text: string }> = {
  blue:   { bg: "rgba(59,130,246,0.08)",   border: "rgba(59,130,246,0.2)",   text: "var(--accent2)" },
  green:  { bg: "rgba(16,185,129,0.08)",   border: "rgba(16,185,129,0.2)",   text: "var(--green)" },
  purple: { bg: "rgba(139,92,246,0.08)",   border: "rgba(139,92,246,0.2)",   text: "var(--accent3)" },
  amber:  { bg: "rgba(245,158,11,0.08)",   border: "rgba(245,158,11,0.2)",   text: "var(--amber)" },
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealOnScroll(sectionRef, ".fade-up", "visible", 0.05);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ padding: "5rem clamp(1rem,5vw,3rem)", maxWidth: 1200, margin: "0 auto" }}
    >
      <div className="fade-up" style={{ transition: "opacity 0.6s, transform 0.6s" }}>
        <SectionLabel>01 About Me</SectionLabel>
      </div>

      {/* Stats row */}
      <div
        className="fade-up"
        style={{
          transition: "opacity 0.6s 0.1s, transform 0.6s 0.1s",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 1,
          background: "var(--border)",
          border: "1px solid var(--border)",
          marginBottom: "3.5rem",
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{ background: "var(--surface)", padding: "2rem 1.5rem", textAlign: "center" }}
          >
            <div
              className="gradient-text-blue"
              style={{ fontFamily: "var(--font-syne)", fontSize: "2.5rem", fontWeight: 800 }}
            >
              {s.num}
            </div>
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.68rem",
                color: "var(--muted)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginTop: "0.3rem",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Two-column content */}
      <div
        className="fade-up"
        style={{
          transition: "opacity 0.6s 0.2s, transform 0.6s 0.2s",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        {/* Left — bio */}
        <div>
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(1.75rem,3vw,2.4rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: "1.5rem",
            }}
          >
            Engineer by choice.
            <br />
            <span style={{ color: "var(--muted)", fontWeight: 400 }}>Polyglot by life.</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.9, marginBottom: "1.25rem" }}>
            I&apos;m a first-year B.Tech CSE (AI/ML) student at Lovely Professional University, building things that
            actually work — not just impressive demos. From RL environments for SQL debugging to voice-driven
            laptop assistants and web threat scrapers, I focus on real engineering with tangible outputs.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.9, marginBottom: "1.25rem" }}>
            My background is unconventional — I&apos;ve lived across West Bengal, Tamil Nadu, Andhra Pradesh, and
            Haryana, attended 7 schools, and speak Tamil, Telugu, Hindi, English, Bengali, and some German.
            That breadth shaped how I think: adaptable, curious, and never afraid to start from scratch.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.9, marginBottom: "1.75rem" }}>
            Currently diving deep into Python, open-source AI tooling, automation workflows, and local model
            deployment. I believe in learning by shipping.
          </p>

          {/* Languages */}
          <div style={{ marginBottom: "1.5rem" }}>
            <Label>Languages Spoken</Label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.75rem" }}>
              {languages.map((l) => {
                const c = langColors[l.color] || langColors.blue;
                return (
                  <span
                    key={l.name}
                    style={{
                      fontSize: "0.7rem",
                      padding: "0.3rem 0.75rem",
                      background: c.bg,
                      border: `1px solid ${c.border}`,
                      borderRadius: 2,
                      color: c.text,
                      fontFamily: "var(--font-dm-mono)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {l.name}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Profiles */}
          <div>
            <Label>Profiles & Platforms</Label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.75rem" }}>
              {profiles.map((p) => {
                const c = langColors[p.color] || langColors.blue;
                return (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "0.7rem",
                      padding: "0.3rem 0.75rem",
                      background: c.bg,
                      border: `1px solid ${c.border}`,
                      borderRadius: 2,
                      color: c.text,
                      fontFamily: "var(--font-dm-mono)",
                      letterSpacing: "0.05em",
                      textDecoration: "none",
                      transition: "opacity 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.7")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                  >
                    {p.name}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right — education */}
        <div>
          <Label>Education Journey</Label>
          <div style={{ marginTop: "1rem" }}>
            {education.map((e, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "1.25rem",
                  padding: "0.85rem 0",
                  borderBottom: i < education.length - 1 ? "1px solid var(--border)" : "none",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: e.current ? "var(--accent)" : "var(--dim)",
                    boxShadow: e.current ? "0 0 8px var(--accent)" : "none",
                    flexShrink: 0,
                    marginTop: "0.4rem",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      color: e.current ? "var(--text)" : "var(--muted)",
                    }}
                  >
                    {e.place}
                    {e.current && (
                      <span
                        style={{
                          marginLeft: "0.5rem",
                          fontSize: "0.6rem",
                          fontFamily: "var(--font-dm-mono)",
                          background: "rgba(59,130,246,0.15)",
                          color: "var(--accent)",
                          border: "1px solid rgba(59,130,246,0.3)",
                          padding: "0.15rem 0.4rem",
                          borderRadius: 2,
                          verticalAlign: "middle",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        Current
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--dim)",
                      fontFamily: "var(--font-dm-mono)",
                      marginTop: "0.15rem",
                    }}
                  >
                    {e.degree} · {e.location} {e.period && `· ${e.period}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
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

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: "0.68rem",
        fontFamily: "var(--font-dm-mono)",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "var(--dim)",
      }}
    >
      {children}
    </div>
  );
}
