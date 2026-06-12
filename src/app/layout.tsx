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
  title: "Hitendra Malviya — Frontend Architect & Engineering Leader",
  description:
    "Frontend architect and Technical Director with 15+ years scaling enterprise web platforms — UI architecture strategy, React and Next.js, AI-driven engineering, and mentorship.",
  alternates: { canonical: "/" },
  authors: [{ name: "Hitendra Malviya", url: "https://hitendramalviya.com" }],
  creator: "Hitendra Malviya",
  keywords: [
    "Hitendra Malviya",
    "Frontend Architect",
    "Technical Director",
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
    title: "Hitendra Malviya — Frontend Architect & Engineering Leader",
    description:
      "15+ years architecting scalable frontend platforms for global enterprises — React, Next.js, AI-driven engineering, and mentorship.",
    url: "https://hitendramalviya.com",
    siteName: "Hitendra Malviya",
    images: [
      { url: "/hitendra.png", width: 1253, height: 832, alt: "Hitendra Malviya" },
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
