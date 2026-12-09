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
  metadataBase: new URL("https://mohmmad-dilshan.vercel.app"),
  title: "Mohmmad Dilshan — Developer & Founder",
  description:
    "Full-Stack Developer (React, Next.js, Node.js) and Founder of CreatorBharat. Building scalable products, security-hardened APIs, and SEO/GEO/AEO solutions.",
  openGraph: {
    title: "Mohmmad Dilshan — Full-Stack Developer & Founder",
    description:
      "Senior Developer @ SnapTech Digital • Founder @ CreatorBharat (Vande Bharatam Selected). React, Next.js, Node.js, Security Audits & SEO/GEO/AEO.",
    type: "website",
    images: [
      {
        url: "/images/dilshan-real.jpg",
        width: 1200,
        height: 1200,
        alt: "Mohmmad Dilshan — Full-Stack Developer & Founder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohmmad Dilshan — Full-Stack Developer & Founder",
    description:
      "Full-Stack Developer & Founder of CreatorBharat. Open to Pan India & Remote roles.",
    images: ["/images/dilshan-real.jpg"],
  },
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
