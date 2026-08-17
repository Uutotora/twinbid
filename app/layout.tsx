import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071011",
  colorScheme: "dark",
};

export const metadata: Metadata = {
    metadataBase: new URL("https://twinbid.io"),
    title: {
      default: "TwinBid — Traffic intelligence for performance advertising",
      template: "%s | TwinBid",
    },
    description:
      "Buy CPC and CPM traffic from 1M+ websites, build campaigns, prepare creatives with AI tools, and track performance in one dashboard.",
    alternates: { canonical: "/" },
    icons: { icon: "/twinbid-mark.svg", shortcut: "/twinbid-mark.svg" },
    openGraph: {
      type: "website",
      url: "/",
      siteName: "TwinBid",
      title: "TwinBid — Traffic intelligence for performance advertising",
      description: "Traffic, creative tools, campaign control, and analytics — one operating layer.",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "TwinBid traffic intelligence platform" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "TwinBid — Traffic intelligence for performance advertising",
      description: "Traffic, creative tools, campaign control, and analytics — one operating layer.",
      images: ["/og.jpg"],
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geologica.variable}>
      <body>{children}</body>
    </html>
  );
}
