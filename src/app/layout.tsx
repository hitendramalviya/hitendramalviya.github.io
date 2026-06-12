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
  title: "Hitendra Malviya — Engineering Leader & JavaScript Expert",
  description:
    "Engineering leader with 15+ years of experience building elegant, scalable applications with React, Next.js, and Node.js — mentoring engineers and exploring AI-driven development.",
  alternates: { canonical: "/" },
  authors: [{ name: "Hitendra Malviya", url: "https://hitendramalviya.com" }],
  creator: "Hitendra Malviya",
  keywords: [
    "Hitendra Malviya",
    "Engineering Leader",
    "Frontend Architect",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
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
    title: "Hitendra Malviya — Engineering Leader & JavaScript Expert",
    description:
      "15+ years crafting scalable web platforms, mentoring engineers, and exploring AI-driven development.",
    url: "https://hitendramalviya.com",
    siteName: "Hitendra Malviya",
    images: [{ url: "/me.jpg", width: 800, height: 800, alt: "Hitendra Malviya" }],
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
