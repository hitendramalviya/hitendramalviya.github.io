import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { person, seo, site } from "@/content/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  keywords: [...seo.keywords],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // verification: { google: "<Search Console HTML-tag token>" } — only needed if
  // verifying via meta tag instead of a DNS TXT record.
  openGraph: {
    title: seo.title,
    description: seo.ogDescription,
    url: site.url,
    siteName: person.name,
    images: [
      {
        url: site.socialImage.src,
        width: site.socialImage.width,
        height: site.socialImage.height,
        alt: site.socialImage.alt,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.ogDescription,
    images: [site.socialImage.src],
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
      className={`${inter.variable} ${fraunces.variable}`}
      // Tells Next.js the smooth scrolling in globals.css is intentional, so it
      // can turn it off during route transitions.
      data-scroll-behavior="smooth"
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes
          to <body> before React hydrates. Suppressing applies to this element's
          own attributes only, not to its children. */}
      <body
        className="bg-canvas font-sans text-ink antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
