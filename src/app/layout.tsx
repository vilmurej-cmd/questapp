import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "QUEST — Daily 15-Min Learning Adventure", description: "A new adventure. Every day. 15 minutes. Then go play outside!" };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-[#FFF9F0] text-[#1A1A2E] font-sans">{children}</body></html>; }
