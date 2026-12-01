"use client";
import { useRef } from "react";
import { personal } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const contacts = [
  {
    label: "Email",
    value: "aryan2025.dutta@gmail.com",
    href: `mailto:${personal.email}`,
    icon: <MailIcon />,
    color: "var(--accent)",
  },
  {
    label: "GitHub",
    value: "Aryan-coder-2025",
    href: personal.github,
    icon: <GitHubIcon />,
    color: "var(--green)",
  },
  {
    label: "LinkedIn",
    value: "Aryan Dutta",
    href: personal.linkedin,
    icon: <LinkedInIcon />,
    color: "var(--accent2)",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useRevealOnScroll(sectionRef, ".fc", "vc", 0.05);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: "5rem clamp(1rem,5vw,3rem)",
        maxWidth: 1200,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <div className="fc" style={{ transition: "opacity 0.6s, transform 0.6s" }}>
        <SectionLabel>04 Contact</SectionLabel>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "1rem",
          }}
        >
          Let&apos;s Build Something
          <br />
          <span style={{ color: "var(--muted)", fontWeight: 400 }}>Together.</span>
        </h2>
        <p
          style={{
            color: "var(--muted)",
            maxWidth: 480,
            margin: "0 auto 2.5rem",
            fontSize: "0.95rem",
            lineHeight: 1.8,
          }}
        >
          Open to collaborations, hackathons, internships, and interesting problems. Drop a message
          — I reply fast.
        </p>
      </div>

      {/* Contact cards */}
      <div
        className="fc"
        style={{
          transition: "opacity 0.6s 0.15s, transform 0.6s 0.15s",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1rem",
        }}
      >
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "1.25rem 2rem",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              textDecoration: "none",
              color: "var(--text)",
              minWidth: 220,
              transition: "border-color 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = c.color;
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            <span style={{ color: c.color, display: "flex", alignItems: "center" }}>{c.icon}</span>
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "0.65rem",
                  fontFamily: "var(--font-dm-mono)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                }}
              >
                {c.label}
              </div>
              <div style={{ fontSize: "0.85rem", fontWeight: 500, marginTop: "0.1rem" }}>{c.value}</div>
            </div>
          </a>
        ))}
      </div>

      {/* Location note */}
      <div
        className="fc"
        style={{
          transition: "opacity 0.6s 0.25s, transform 0.6s 0.25s",
          marginTop: "2.5rem",
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.72rem",
          color: "var(--dim)",
          letterSpacing: "0.12em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--green)",
            display: "inline-block",
            boxShadow: "0 0 5px var(--green)",
          }}
        />
        Based in Punjab, India · Available globally for remote work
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
        justifyContent: "center",
        gap: "0.5rem",
      }}
    >
      <span style={{ color: "var(--dim)" }}>{"//"}</span>
      {children}
    </div>
  );
}

function MailIcon() {
  return (
    <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,12 2,6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
