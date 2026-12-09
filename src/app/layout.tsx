import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Caveat,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mohmmad Dilshan — Developer & Founder",
  description:
    "Full-Stack Developer (React, Next.js, Node.js) and Founder of CreatorBharat. Building scalable products, security-hardened APIs, and SEO/GEO/AEO solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${caveat.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#0F172A] font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
