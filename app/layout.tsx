import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LabSprite } from "../components/lab/art";
import { INTRO_SCRIPT } from "../lib/intro";
import { SITE } from "../lib/site";
import "./globals.css";

// M PLUS Rounded 1c, Latin only. Google's own stylesheet for it carries over a hundred Japanese subsets.
const rounded = localFont({
  src: [
    { path: "./fonts/m-plus-rounded-1c-500-latin.woff2", weight: "500" },
    { path: "./fonts/m-plus-rounded-1c-800-latin.woff2", weight: "800" },
  ],
  variable: "--font-rounded",
  display: "swap",
});

const socialImage = {
  url: SITE.ogImage,
  width: 1200,
  height: 630,
  alt: SITE.title,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    SITE.name,
    "Full-stack Web Developer",
    "Web Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Laravel",
    "Portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ff2e88",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior keeps route changes instant while in-page links scroll smoothly.
    // suppressHydrationWarning: the intro script sets data-intro on this element before React loads.
    <html lang="en" className={rounded.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LabSprite />
        <div id="top" className="page">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
