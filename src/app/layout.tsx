import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Plus_Jakarta_Sans, Sora } from "next/font/google";
import { company } from "@/data/site";
import { seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  ...pageMetadata(seo.home),
  // Review build: keep the site out of search results. Remove this line at launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#004978",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${jakarta.variable} ${sora.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
