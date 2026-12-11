import type { Metadata } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { AmbientBackdrop } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPortfolioContent } from "@/lib/content-service";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Anurag Gupta — Founder of Orvylio & Engineering Student",
    template: "%s | Anurag Gupta",
  },
  description:
    "Personal portfolio of Anurag Gupta — B.Tech student at SVIET (IKGPTU), Founder of Orvylio, Eureka 1.0 1st Place Winner (LOCALINK), and Smart India Hackathon 2026 Top 50 Round 1 finalist (LegalLens).",
  keywords: [
    "Anurag Gupta",
    "Orvylio",
    "SVIET",
    "IKGPTU",
    "LOCALINK",
    "LegalLens",
    "Eureka 1.0",
    "Smart India Hackathon 2026",
    "Student Founder Portfolio",
  ],
  authors: [{ name: "Anurag Gupta" }],
  openGraph: {
    title: "Anurag Gupta — Founder of Orvylio & Engineering Student",
    description:
      "Engineering student, startup founder building Orvylio, and hackathon builder.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { profile } = getPortfolioContent();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050508] text-[#f5f7ff]">
        <MotionProvider>
          <AmbientBackdrop />
          <Navbar ownerName={profile.name} />
          <main id="main-content" className="flex-1 pt-24 sm:pt-28">
            {children}
          </main>
          <Footer profile={profile} />
        </MotionProvider>
      </body>
    </html>
  );
}
