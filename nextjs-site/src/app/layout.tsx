import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteChrome from '@/components/site-chrome';
import MotionProvider from '@/components/motion-provider';

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mragentix.ai"),
  title: "MR Agentix | Custom AI Agents & Software",
  description:
    "MR Agentix builds custom AI agents, web applications, internal tools, CRMs, voice agents and back-office automation, runs them as managed agent ops, and sets teams up with ICM workspaces, workflow audits and AI coding workflows. Based in St. Louis, MO.",
  keywords: [
    "custom AI agents",
    "AI agent development",
    "ICM workspace",
    "agentic workflows",
    "web application development",
    "custom software",
    "internal tools",
    "CRM automation",
    "automated follow-up",
    "voice AI agents",
    "document automation",
    "MCP servers",
    "managed AI agents",
    "AI workflow audit",
    "AI coding setup",
    "AI workshops",
    "St. Louis",
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: "MR Agentix | Custom AI Agents & Software",
    description:
      "Custom AI agents and software, managed agent ops, and AI setup for teams. Based in St. Louis, working nationwide.",
    type: "website",
    url: "https://mragentix.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "MR Agentix | Custom AI Agents & Software",
    description:
      "Custom AI agents and software, managed agent ops, and AI setup for teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <MotionProvider>
          <SiteChrome />
          {children}
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://mragentix.ai/#organization",
              name: "MR Agentix",
              url: "https://mragentix.ai",
              email: "hello@mragentix.ai",
              description:
                "Custom AI agents, web applications, internal tools, CRMs, voice agents and back-office automation; managed agent ops; ICM workspaces, workflow audits, AI coding setup and team workshops.",
              areaServed: "US",
              address: {
                "@type": "PostalAddress",
                addressLocality: "St. Louis",
                addressRegion: "MO",
                addressCountry: "US",
              },
              founder: {
                "@id": "https://mragentix.ai/about#mike",
              },
            }).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}
