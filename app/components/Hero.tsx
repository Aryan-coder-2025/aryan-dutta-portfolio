"use client";
import { useEffect, useRef } from "react";
import { personal } from "../data/portfolio";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px clamp(1rem,5vw,3rem) 4rem",
        position: "relative",
      }}
    >
      {/* Eyebrow badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.75rem",
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.72rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "var(--accent)",
          border: "1px solid var(--border2)",
          padding: "0.4rem 1rem",
          borderRadius: 2,
          background: "rgba(59,130,246,0.05)",
          marginBottom: "1.75rem",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--green)",
            boxShadow: "0 0 6px var(--green)",
            display: "inline-block",
          }}
        />
        B.Tech CSE (AI/ML) · LPU · Class of 2029
      </div>

      {/* Name */}
      <h1
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(3rem,9vw,7rem)",
          fontWeight: 800,
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
          marginBottom: "0.75rem",
        }}
      >
        <span style={{ color: "var(--text)" }}>ARYAN </span>
        <br />
        <span className="gradient-text">DUTTA</span>
      </h1>

      {/* Role */}
      <p
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(0.9rem,2vw,1.25rem)",
          fontWeight: 500,
          color: "var(--muted)",
          margin: "1.5rem 0",
          letterSpacing: "0.03em",
        }}
      >
        AI/ML Engineer &nbsp;·&nbsp; Full-Stack Builder &nbsp;·&nbsp; Open-Source Hacker
      </p>

      {/* Bio */}
      <p
        style={{
          maxWidth: 640,
          fontSize: "clamp(0.875rem,1.5vw,1rem)",
          color: "var(--muted)",
          lineHeight: 1.85,
          margin: "0 auto 2.5rem",
        }}
      >
        Engineering practical AI systems from the ground up — RL environments, voice assistants,
        threat intelligence scrapers. Fluent in 5 languages, typing in Python, dreaming in vectors.
      </p>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <a
          href="#projects"
          onClick={(e) => handleScroll(e, "#projects")}
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent2))",
            color: "#fff",
            fontWeight: 600,
            fontSize: "0.8rem",
            padding: "0.75rem 1.75rem",
            borderRadius: 2,
            border: "none",
            cursor: "pointer",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontFamily: "var(--font-dm-mono)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "opacity 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = "0.85";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = "1";
            (e.currentTarget as HTMLElement).style.transform = "none";
          }}
        >
          <GitHubIcon size={14} />
          View Projects
        </a>

        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "transparent",
            color: "var(--text)",
            fontWeight: 500,
            fontSize: "0.8rem",
            padding: "0.75rem 1.75rem",
            borderRadius: 2,
            border: "1px solid var(--border2)",
            cursor: "pointer",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontFamily: "var(--font-dm-mono)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "border-color 0.2s, background 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            (e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.06)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)";
            (e.currentTarget as HTMLElement).style.background = "transparent";
            (e.currentTarget as HTMLElement).style.transform = "none";
          }}
        >
          <ExternalIcon size={14} />
          GitHub Profile
        </a>

        <a
          href="#contact"
          onClick={(e) => handleScroll(e, "#contact")}
          style={{
            background: "transparent",
            color: "var(--text)",
            fontWeight: 500,
            fontSize: "0.8rem",
            padding: "0.75rem 1.75rem",
            borderRadius: 2,
            border: "1px solid var(--border2)",
            cursor: "pointer",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontFamily: "var(--font-dm-mono)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "border-color 0.2s, background 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            (e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.06)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)";
            (e.currentTarget as HTMLElement).style.background = "transparent";
            (e.currentTarget as HTMLElement).style.transform = "none";
          }}
        >
          <MailIcon size={14} />
          Get In Touch
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          color: "var(--dim)",
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.6rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        <div
          className="animate-scroll-line"
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />
        scroll
      </div>
    </section>
  );
}

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function ExternalIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function MailIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,12 2,6" />
    </svg>
  );
}
