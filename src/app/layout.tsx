import type { Metadata } from "next";
import "./globals.css";
import { Vazirmatn } from "next/font/google";


const vazirmatn = Vazirmatn({ subsets: ["arabic"] });


export const metadata: Metadata = {
  title: "صدور فاکتور",
  description: "نمونه صدور PDF فارسی با Next.js و Puppeteer",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
    <body className={vazirmatn.className + " bg-gray-50 text-gray-900"}>{children}</body>
    </html>
  );
}