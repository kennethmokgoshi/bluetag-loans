import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BlueTag Loans - Quick Emergency Loans in Pretoria | NCR Registered",
  description: "Get emergency loans from R1,000 to R15,000 with same-day approval in Pretoria. NCR registered, transparent pricing, flexible 1-3 month terms. Apply online now.",
  keywords: "emergency loans, quick loans, Pretoria loans, NCR registered, same day approval, short term loans, cash loans, South Africa",
  authors: [{ name: "BlueTag Loans" }],
  creator: "BlueTag Loans",
  publisher: "BlueTag Loans",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://bluetagloans.co.za",
    siteName: "BlueTag Loans",
    title: "BlueTag Loans - Quick Emergency Loans in Pretoria",
    description: "Get emergency loans from R1,000 to R15,000 with same-day approval in Pretoria. NCR registered, transparent pricing, flexible terms.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BlueTag Loans - Emergency Loans in Pretoria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BlueTag Loans - Quick Emergency Loans in Pretoria",
    description: "Get emergency loans from R1,000 to R15,000 with same-day approval. NCR registered, transparent pricing.",
    images: ["/og-image.jpg"],
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#1e40af",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-gray-50 text-gray-900">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
