import { Geist, Geist_Mono } from "next/font/google";

// The Geist fonts the shadcn dashboard theme expects (globals.css maps
// --font-mono to --font-geist-mono). They used to be set up in the root
// layout, which made every public page ship their @font-face rules and a
// preconnect, though the public site only uses Arial, Georgia and Courier New
// (PERF-08). A dashboard/app layout should import this and put
// `dashboardFontClassName` on its root element; next/font only emits the
// fonts for routes that import it.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const dashboardFontClassName = `${geistSans.variable} ${geistMono.variable}`;
