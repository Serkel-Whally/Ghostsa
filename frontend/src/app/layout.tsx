import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GhostMarketplace — Enter the Unknown",
  description: "Discover, share and trade betting-code content from independent providers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
