import type { Metadata } from "next";
import { Anton, Inter, Silkscreen } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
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
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
