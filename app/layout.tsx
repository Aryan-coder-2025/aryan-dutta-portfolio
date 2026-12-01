import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Dutta — AI/ML Engineer & Full-Stack Builder",
  description: "Portfolio of Aryan Dutta — B.Tech CSE (AI/ML) student at LPU. Building RL environments, voice assistants, threat scrapers and full-stack apps.",
  keywords: ["Aryan Dutta","AI ML Engineer","Full Stack Developer","Next.js Portfolio","LPU","Python","React","Reinforcement Learning"],
  authors: [{ name: "Aryan Dutta", url: "https://github.com/Aryan-coder-2025" }],
  openGraph: { title: "Aryan Dutta — AI/ML Engineer", description: "Building practical AI systems from the ground up.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Bricolage+Grotesque:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
