import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple — Bet codes, made simple",
  description: "Discover sports betting codes shared by independent providers on Simple.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
