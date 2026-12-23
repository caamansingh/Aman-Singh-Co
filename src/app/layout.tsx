import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import ChatBot from "@/components/ChatBot";
import SmoothScroll from "@/components/SmoothScroll";
import { firm } from "@/lib/content";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(firm.url),
  // Proves ownership to Google Search Console; keep it, or verification lapses.
  verification: { google: "rSmAFCr5X4vqQuhndMXE14yyQy7Sji6qbw0SXBphDYk" },
  // Tells search engines each page's one true address (not the vercel.app copy).
  alternates: { canonical: "./" },
  title: {
    default: "Aman Singh & Co | Chartered Accountants",
    template: "%s | Aman Singh & Co",
  },
  description:
    "Aman Singh & Co, Chartered Accountants, Virar. Proprietor: CA Aman Kumar Singh. Firm particulars, tax calculators and compliance calendar.",
};

/** Firm details in the format search engines read. Facts only. */
const firmData = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: firm.name,
  url: firm.url,
  email: firm.email,
  telephone: firm.phone,
  // Tells search engines that the proprietor and the LinkedIn profile are the same person.
  founder: {
    "@type": "Person",
    name: firm.principal.replace(/^CA /, ""),
    alternateName: [firm.principal, "CA Aman Singh"],
    jobTitle: firm.principalTitle,
    url: `${firm.url}/about`,
    sameAs: [firm.linkedin],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "C 703, Rishabh Platinum, Sector 5, Padmavati Nagar",
    addressLocality: "Virar",
    addressRegion: "Maharashtra",
    postalCode: "401303",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(firmData) }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
        <ChatBot />
        <SmoothScroll />
      </body>
    </html>
  );
}
