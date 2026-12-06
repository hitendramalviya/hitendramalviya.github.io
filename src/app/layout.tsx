import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hitendramalviya.com"),
  title: "Hitendra Malviya — Technical Director & GenAI Solution Architect",
  description:
    "GenAI solution architect and Technical Director with 15+ years building enterprise platforms — end-to-end AI solution architecture, agentic workflows, and engineering leadership.",
  alternates: { canonical: "/" },
  authors: [{ name: "Hitendra Malviya", url: "https://hitendramalviya.com" }],
  creator: "Hitendra Malviya",
  keywords: [
    "Hitendra Malviya",
    "GenAI Solution Architect",
    "AI Solution Architecture",
    "Agentic AI",
    "Technical Director",
    "Frontend Architect",
    "Engineering Leader",
    "UI Architecture",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "AI-driven Development",
    "Mentorship",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // verification: { google: "<Search Console HTML-tag token>" } — only needed if
  // verifying via meta tag instead of a DNS TXT record.
  openGraph: {
    title: "Hitendra Malviya — Technical Director & GenAI Solution Architect",
    description:
      "Technical Director turning GenAI into enterprise-grade products — 15+ years of solution architecture and engineering leadership.",
    url: "https://hitendramalviya.com",
    siteName: "Hitendra Malviya",
    images: [
      {
        url: "/hitendra.png",
        width: 1253,
        height: 832,
        alt: "Hitendra Malviya",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
