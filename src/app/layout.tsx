import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION, SITE_URL } from "@/lib/seo";

// The fonts are kept in the project: loaded from Google, a failed download
// silently swaps every one of them for Arial.
const syncopate = localFont({
  src: [
    { path: "./fonts/Syncopate-Regular.woff2", weight: "400" },
    { path: "./fonts/Syncopate-Bold.woff2", weight: "700" },
  ],
  variable: "--font-syncopate",
  preload: false, // on no page's first screen
});

const montserrat = localFont({
  src: "./fonts/Montserrat.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
});

const inter = localFont({
  src: "./fonts/Inter.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

// Condensed display face for the divisions panel titles and footer wordmark.
const anton = localFont({
  src: "./fonts/Anton.woff2",
  weight: "400",
  variable: "--font-anton",
  preload: false, // on no page's first screen
});

// The logo's own typeface: header names, menu and logo.
const handel = localFont({
  src: "./fonts/HandelGo.woff2",
  weight: "100 900",
  variable: "--font-handel",
});

const DESCRIPTION =
  "Industrial engineering, manufacturing, customized storage and transportation solutions.";

// Favicons, the Apple touch icon and the share images come from the file
// conventions in this folder (favicon.ico, icon.png, apple-icon.png,
// opengraph-image.png, twitter-image.png); the PWA manifest is manifest.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Four Lines Industries LLC",
    template: "%s | Four Lines Industries",
  },
  description: DESCRIPTION,
  applicationName: "Four Lines",
  openGraph: {
    type: "website",
    siteName: "Four Lines Industries LLC",
    title: "Four Lines Industries LLC",
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Four Lines Industries LLC",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syncopate.variable} ${montserrat.variable} ${inter.variable} ${anton.variable} ${handel.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-black text-white selection:bg-blue-600/30 font-tertiary">
        <JsonLd data={ORGANIZATION} />
        <LenisProvider>
          <Navbar />
          <main data-page="" className="@container w-full min-w-0 flex-grow">
            {children}
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}
