import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans-var" });

export const metadata: Metadata = {
  title: "TWOFIVENINE",
  description: "Study notes and mock tests for CS259 subjects.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <div className="flex min-h-dvh flex-col lg:flex-row">
          <Suspense fallback={<div className="hidden w-60 shrink-0 border-r border-line bg-surface lg:block" />}>
            <Sidebar />
          </Suspense>
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}
