"use client";
import { useRef } from "react";
import { projects, type ProjectStatus } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const badgeStyles: Record<ProjectStatus, { bg: string; color: string; border: string }> = {
  hackathon: { bg: "rgba(139,92,246,0.1)",  color: "var(--accent3)", border: "rgba(139,92,246,0.25)" },
  completed: { bg: "rgba(59,130,246,0.12)", color: "var(--accent)",  border: "rgba(59,130,246,0.3)" },
  wip:       { bg: "rgba(245,158,11,0.1)",  color: "var(--amber)",   border: "rgba(245,158,11,0.25)" },
};

const iconBg: Record<string, { bg: string; border: string }> = {
  "🧠": { bg: "linear-gradient(135deg,rgba(59,130,246,.2),rgba(6,182,212,.1))", border: "rgba(59,130,246,0.3)" },
  "💰": { bg: "linear-gradient(135deg,rgba(16,185,129,.2),rgba(6,182,212,.1))", border: "rgba(16,185,129,0.3)" },
  "🎬": { bg: "linear-gradient(135deg,rgba(239,68,68,.15),rgba(245,158,11,.1))",border: "rgba(239,68,68,0.25)" },
  "🔍": { bg: "linear-gradient(135deg,rgba(239,68,68,.15),rgba(139,92,246,.1))",border: "rgba(239,68,68,0.2)" },
  "🎙️":{ bg: "linear-gradient(135deg,rgba(139,92,246,.2),rgba(59,130,246,.1))", border: "rgba(139,92,246,0.3)" },
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealOnScroll(sectionRef, ".fp", "vp", 0.05);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: "5rem clamp(1rem,5vw,3rem)", maxWidth: 1200, margin: "0 auto" }}
    >
      <div className="fp" style={{ transition: "opacity 0.6s, transform 0.6s" }}>
        <SectionLabel>03 Projects</SectionLabel>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(1.8rem,3vw,2.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "2.5rem",
          }}
        >
          What I&apos;ve Built
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {projects.map((project, i) => {
          const badge = badgeStyles[project.status];
          const ic = iconBg[project.icon] || iconBg["🧠"];

          return (
            <div
              key={project.id}
              className={`fp card-accent-line${project.featured ? " featured" : ""}`}
              style={{
                transition: `opacity 0.5s ${i * 0.07}s, transform 0.5s ${i * 0.07}s, border-color 0.3s`,
                background: "var(--surface)",
                border: project.featured
                  ? "1px solid rgba(59,130,246,0.25)"
                  : "1px solid var(--border)",
                padding: "2rem",
                borderRadius: 2,
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem" }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    background: ic.bg,
                    border: `1px solid ${ic.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.1rem",
                    flexShrink: 0,
                  }}
                >
                  {project.icon}
                </div>
                <span
                  style={{
                    fontSize: "0.63rem",
                    fontFamily: "var(--font-dm-mono)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "0.25rem 0.6rem",
                    borderRadius: 2,
                    background: badge.bg,
                    color: badge.color,
                    border: `1px solid ${badge.border}`,
                    whiteSpace: "nowrap",
                  }}
                >
                  {project.statusLabel}
                </span>
              </div>

              {/* Name */}
              <div
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "1.12rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.2,
                }}
              >
                {project.name}
              </div>

              {/* Description */}
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.75, flexGrow: 1 }}>
                {project.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: "0.65rem",
                      padding: "0.2rem 0.55rem",
                      background: "var(--surface2)",
                      border: "1px solid var(--border)",
                      color: "var(--dim)",
                      fontFamily: "var(--font-dm-mono)",
                      borderRadius: 2,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: "0.65rem", marginTop: "auto" }}>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.1)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                  >
                    <GitHubIcon size={12} /> GitHub
                  </a>
                ) : (
                  <span style={{ ...linkStyle, color: "var(--dim)", borderColor: "var(--border)", cursor: "default" }}>
                    <LockIcon size={12} /> Private Repo
                  </span>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.1)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                  >
                    <ExternalIcon size={12} /> Live Demo
                  </a>
                )}
              </div>

              {/* Collaborators */}
              {project.collaborators.length > 1 && (
                <div
                  style={{
                    fontSize: "0.67rem",
                    color: "var(--dim)",
                    fontFamily: "var(--font-dm-mono)",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "0.75rem",
                  }}
                >
                  Built with: {project.collaborators.join(", ")}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

const linkStyle: React.CSSProperties = {
  fontSize: "0.72rem",
  fontFamily: "var(--font-dm-mono)",
  color: "var(--accent)",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.3rem",
  padding: "0.3rem 0.75rem",
  border: "1px solid rgba(59,130,246,0.25)",
  borderRadius: 2,
  transition: "background 0.2s",
  letterSpacing: "0.04em",
};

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

function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function ExternalIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function LockIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
