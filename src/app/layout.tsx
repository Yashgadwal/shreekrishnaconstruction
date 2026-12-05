import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Shree Krishna Construction | Premium Real Estate & Plots in Ujjain",
  description:
    "Discover verified residential and commercial plots across prime locations in Ujjain with Shree Krishna Construction. Trusted guidance, transparent property discovery, and prime locations.",
  keywords: [
    "Shree Krishna Construction",
    "Plots in Ujjain",
    "Real Estate Ujjain",
    "Residential Plots Nanakheda",
    "Commercial Land Ujjain",
    "Indore Road Plots Ujjain",
    "Mahakal Corridor Property",
  ],
  authors: [{ name: "Shree Krishna Construction" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#FAF9F6] text-charcoal">
      <body className={`${plusJakarta.variable} ${playfairDisplay.variable} font-sans bg-[#FAF9F6] text-charcoal antialiased selection:bg-emerald-100 selection:text-forest-900`}>
        {children}
      </body>
    </html>
  );
}
