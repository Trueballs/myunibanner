import type { Metadata } from "next";
// Removed unused Geist_Mono import
import OnboardingModal from "@/components/OnboardingModal";
import { LanguageProvider } from "@/context/LanguageContext";
import { getServerLanguage } from "@/lib/server-language";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

import { Crimson_Text,Geist,Lexend } from "next/font/google";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const crimsonText = Crimson_Text({
  variable: "--font-crimson-text",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Myunibanner — Create your custom LinkedIn banner",
  description: "Create a professional LinkedIn background banner for your university in seconds. Free, one-click download.",
  openGraph: {
    title: "Myunibanner — Create your custom LinkedIn banner",
    description: "Personalized LinkedIn banners for students and alumni.",
    type: "website",
    url: "https://myunibanner.vercel.app",
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getServerLanguage();
  return (
    <html lang={lang === "no" ? "nb" : "en"}>
      <head>
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2231701309996004"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geist.variable} ${lexend.variable} ${crimsonText.variable} font-lexend antialiased`}
      >
        <LanguageProvider initialLang={lang}>
          <OnboardingModal />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
