import type { Metadata } from "next";
import { Anton, Inter, Silkscreen } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { V4Footer } from "@/components/v4";
import { ByVersion, V4Header } from "@/components/v4-chrome";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Stand-in for WC Pixel (ships with the brand files). Swap in via next/font/local when available.
const pixel = Silkscreen({ variable: "--font-pixel-face", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "WizzleCraft · Proof, not guesswork.",
    template: "%s · WizzleCraft",
  },
  description: "WizzleCraft is a performance marketing agency that proves results before it scales spend.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${pixel.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-control bg-violet px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ByVersion v4={<V4Header />}>
          <Header />
        </ByVersion>
        <main id="main" className="flex-1">
          {children}
        </main>
        <ByVersion v4={<V4Footer />}>
          <Footer />
        </ByVersion>
      </body>
    </html>
  );
}
