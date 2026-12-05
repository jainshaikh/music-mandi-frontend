import type { Metadata } from "next";
import "./globals.css";

// No web fonts here: the public site uses system fonts (Arial, Georgia,
// Courier New). The Geist fonts for future dashboards live in
// src/lib/dashboardFonts.ts, for their own layout to import (PERF-08).

export const metadata: Metadata = {
  title: "Music Mandi",
  description: "Music Mandi frontend",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The public site sets `scroll-behavior: smooth` for in-page anchors;
      // this tells Next.js to switch it off during route changes so a new
      // page starts at the top instantly instead of animating there.
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
