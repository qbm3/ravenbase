import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Host_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Ravenbase | Build your wealth on better trading insight",
  description: "Ravenbase brings your wallet, investment plans, live market prices and professional traders to copy into one global platform.",
};

export const viewport: Viewport = { themeColor: "#020409" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
