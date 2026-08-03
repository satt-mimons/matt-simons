import type { Metadata } from "next";
import { Instrument_Serif, Newsreader, Inter } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: site.wordmark,
    template: `%s · ${site.wordmark}`,
  },
  description: site.metaDescription,
  metadataBase: new URL("https://matt-simons.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${newsreader.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
