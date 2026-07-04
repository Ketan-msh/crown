import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CROWN Sekuwa | Charcoal Grill & Multi-Cuisine Restaurant & Bar",
  description: "Taste the royal flavors of authentic charcoal-grilled Nepali Sekuwa, Thakali Khana sets, Newari specialties, and a full bar in Harisiddhi, Lalitpur.",
  keywords: ["Crown Sekuwa", "Sekuwa Lalitpur", "Nepali Restaurant Harisiddhi", "Thakali Khana Lalitpur", "Charcoal Grill Nepal", "Newari Khaja Set"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-brand-cream text-brand-black font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
