import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import ProductNamesProvider from "@/components/contact/ProductNames";
import { getContent, productNames } from "@/lib/content";
import { MORE_PAGES } from "@/lib/pages";
import { ORGANIZATION, SITE_URL } from "@/lib/seo";

// The fonts are kept in the project: loaded from Google, a failed download
// silently swaps every one of them for Arial.
const inter = localFont({
  src: "./fonts/Inter.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

// The logo's own typeface: logo, menu, headings and big numbers.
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { posts } = await getContent();
  return (
    <html lang="en" className={`${inter.variable} ${handel.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-black text-white selection:bg-brand/30 font-tertiary">
        <JsonLd data={ORGANIZATION} />
        <LenisProvider>
          <Navbar pages={MORE_PAGES.filter((p) => p.href !== "/blog" || posts.length > 0)} />
          <main data-page="" className="@container w-full min-w-0 flex-grow">
            <ProductNamesProvider names={await productNames()}>{children}</ProductNamesProvider>
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}
