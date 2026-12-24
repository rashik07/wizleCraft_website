import type { Metadata } from "next";
import { PREVIEW } from "@/lib/data-v4";

// Keep the page out of search results while it still shows placeholders.
export const metadata: Metadata = PREVIEW ? { robots: { index: false, follow: false } } : {};

export default function V4Layout({ children }: LayoutProps<"/v4">) {
  return <div className="v4 text-ink">{children}</div>;
}
