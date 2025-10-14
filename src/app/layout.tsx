import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../contexts/CartContext";
import { AuthProvider } from "../contexts/AuthContext";
import { ShoppingCart } from "../components/ShoppingCart";
import { ErrorBoundary } from "../components/ErrorBoundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shuk.info - Kosher Food Marketplace",
  description: "The Kosher Food Market of New York, in One Place. Order delicious meals for your Shabbat experience.",
  keywords: "kosher food, shabbat meals, jewish catering, kosher restaurants, new york, shuk, kosher marketplace",
  authors: [{ name: "Shuk.info" }],
  creator: "Shuk.info",
  publisher: "Shuk.info",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shuk.info",
    siteName: "Shuk.info",
    title: "Shuk.info - Kosher Food Marketplace",
    description: "The Kosher Food Market of New York, in One Place. Order delicious meals for your Shabbat experience.",
    images: [
      {
        url: "https://shuk.info/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shuk.info - Kosher Food Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shuk.info - Kosher Food Marketplace",
    description: "The Kosher Food Market of New York, in One Place. Order delicious meals for your Shabbat experience.",
    images: ["https://shuk.info/og-image.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://shuk.info",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorBoundary>
          <AuthProvider>
            <CartProvider>
              {children}
              <ShoppingCart />
            </CartProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
