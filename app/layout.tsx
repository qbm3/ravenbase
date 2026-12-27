import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
// First, so that the styles of a component win over the shared ones.
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { Ticker } from "@/components/Ticker";

const sans = Host_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Ravenbase | Build your wealth on better trading insight", template: "%s | Ravenbase" },
  description: "Ravenbase brings your wallet, investment plans, live market prices and professional traders to copy into one global platform.",
};

export const viewport: Viewport = { themeColor: "#020409" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} data-scroll-behavior="smooth">
      <body>
        <PageTransition>
          <Ticker />
          <Header />
          {children}
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
