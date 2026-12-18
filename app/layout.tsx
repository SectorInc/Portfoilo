import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile, SITE_URL } from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const description =
  "Somto Emmanuel Chinedu is a backend developer from Abuja, Nigeria, building reliable, secure services with Python, FastAPI and SQL. Explore projects, experience and get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Somto Emmanuel Chinedu — Backend Developer",
    template: "%s — Somto Emmanuel Chinedu",
  },
  description,
  applicationName: "Somto Emmanuel Chinedu — Portfolio",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Somto Emmanuel Chinedu",
    "Backend Developer",
    "Python",
    "FastAPI",
    "SQL",
    "REST API",
    "Software Tester",
    "Abuja",
    "Nigeria",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: profile.name,
    title: "Somto Emmanuel Chinedu — Backend Developer",
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Somto Emmanuel Chinedu — Backend Developer · Python, FastAPI, SQL",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somto Emmanuel Chinedu — Backend Developer",
    description,
    images: [{ url: "/og.png", alt: "Somto Emmanuel Chinedu — Backend Developer" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#151311" },
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
  ],
};

// Runs before first paint so the saved theme applies without a flash.
const themeInit = `(function(){try{var t=localStorage.getItem("theme");var d=document.documentElement;if(t==="light"){d.classList.remove("dark");}else{d.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-svh font-sans antialiased">
        <div aria-hidden className="page-glow" />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
