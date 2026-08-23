import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Caveat } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A/Bsolutely Labs | Lifecycle, Retention & Conversion Strategy",
  description:
    "Lifecycle, retention, email, SMS, automation and conversion strategy designed to turn more of your existing audience into customers and repeat revenue.",
  metadataBase: new URL("https://absolutelylabs.com"),
  openGraph: {
    title: "A/Bsolutely Labs | The Science Behind Better Conversions",
    description:
      "Lifecycle, retention, email, SMS, automation and conversion strategy designed to turn more of your existing audience into customers and repeat revenue.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-screen bg-cream text-espresso">{children}</body>
    </html>
  );
}
