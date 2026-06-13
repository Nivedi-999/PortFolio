import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Nivedi Misal | Cybersecurity Engineer & Full-Stack Developer",
  description:
    "Premium dark-theme cybersecurity portfolio for Nivedi Misal featuring projects, skills, GitHub stats, resume, and contact information.",
  keywords: [
    "Nivedi Misal",
    "Cybersecurity Engineer",
    "Full-Stack Developer",
    "Flutter Developer",
    "AI Security",
    "Portfolio"
  ],
  openGraph: {
    title: "Nivedi Misal | Cybersecurity Engineer & Full-Stack Developer",
    description:
      "Modern dark-theme portfolio with cybersecurity-inspired branding, motion design, GitHub stats, and detailed projects.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nivedi Misal | Cybersecurity Engineer & Full-Stack Developer",
    description:
      "Modern dark-theme portfolio with cybersecurity-inspired branding, motion design, GitHub stats, and detailed projects."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nivedi Misal",
    jobTitle: "Cybersecurity Engineer & Full-Stack Developer",
    sameAs: ["https://github.com/Nivedi-999"]
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <body>
        <Script
          id="person-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
