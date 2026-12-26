import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
export const metadata: Metadata = {
  title: "MD Mehedi Hasan | AI Researcher & Technology Builder",
  description: "Portfolio of MD Mehedi Hasan — AI/ML research, computer vision projects, education initiatives, and community leadership.",
  keywords: ["MD Mehedi Hasan", "AI Researcher", "Machine Learning", "Computer Vision", "Bangladesh", "Portfolio"],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body className={`${geistSans.variable} ${geistMono.variable}`}><Analytics/><SpeedInsights/>{children}</body></html>;
}
