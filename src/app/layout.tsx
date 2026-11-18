import type { Metadata, Viewport } from "next";
import { Syncopate, Montserrat, Inter, Anton } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";

const syncopate = Syncopate({ 
  subsets: ["latin"], 
  weight: ["400", "700"],
  variable: "--font-syncopate" 
});

const montserrat = Montserrat({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat" 
});

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

// Condensed display face for the divisions panel titles and footer wordmark.
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fourlines-henna.vercel.app";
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
    <html lang="en" className={`${syncopate.variable} ${montserrat.variable} ${inter.variable} ${anton.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-black text-white selection:bg-blue-600/30 font-tertiary">
        <LenisProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}
