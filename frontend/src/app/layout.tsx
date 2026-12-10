import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kilcode — Your next code. One place.",
  description: "Discover sports betting codes shared by independent providers on Kilcode. Browse listings and review details in one marketplace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
