import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "cyrillic"], display: "swap" });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f2f4ef",
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://twinbid.io"),
  title: { default: "TwinBid — Performance traffic, in one intelligent workspace", template: "%s | TwinBid" },
  description: "Buy CPC and CPM traffic from 1M+ websites, create campaigns with AI-assisted tools, and analyze performance in one workspace.",
  alternates: { canonical: "/" },
  icons: { icon: "/twinbid-mark.svg", shortcut: "/twinbid-mark.svg" },
  openGraph: {
    type: "website", url: "/", siteName: "TwinBid",
    title: "TwinBid — Media buying moves at signal speed",
    description: "Performance traffic, creative tools, campaign control, and analytics — one intelligent workspace.",
    images: [{ url: "/og-v2.jpg", width: 1200, height: 630, alt: "TwinBid performance traffic platform" }],
  },
  twitter: { card: "summary_large_image", title: "TwinBid — Media buying moves at signal speed", description: "Performance traffic in one intelligent workspace.", images: ["/og-v2.jpg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(function(){try{var allowed=['light','carbon','signal'];var query=new URLSearchParams(location.search).get('theme');var saved=localStorage.getItem('twinbid-theme');var theme=allowed.includes(query)?query:(allowed.includes(saved)?saved:'light');if(allowed.includes(query)){localStorage.setItem('twinbid-theme',query)}document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme==='carbon'?'dark':'light';var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.content=theme==='carbon'?'#0c110f':theme==='signal'?'#d7ff70':'#f2f4ef'}}catch(e){document.documentElement.dataset.theme='light';}})();`;
  return (
    <html lang="en" className={`${manrope.variable} ${syne.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
