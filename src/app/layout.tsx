import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TOSTEM India | Leading Aluminium Windows & Doors Manufacturer",
  description:
    "TOSTEM is a globally trusted Japanese brand known for its high-quality aluminium windows and doors. Part of LIXIL Group, we blend thoughtful design with practical functionality. Explore sliding, casement, French doors & more.",
  keywords: [
    "TOSTEM",
    "aluminium windows",
    "aluminium doors",
    "Japanese windows",
    "pre-engineered system windows",
    "TEXGUARD",
    "LIXIL",
    "sliding doors",
    "casement windows",
    "French doors",
    "bi-fold doors",
    "steel entrance doors",
    "window manufacturer India",
    "door manufacturer India",
  ],
  authors: [{ name: "TOSTEM India" }],
  icons: {
    icon: "https://www.tostemindia.com/favicon.ico",
  },
  openGraph: {
    title: "TOSTEM India | Leading Aluminium Windows & Doors Manufacturer",
    description:
      "TOSTEM brings Japanese innovation to India with premium aluminium windows and doors. Explore our range of pre-engineered system windows with TEXGUARD technology.",
    url: "https://www.tostemindia.com",
    siteName: "TOSTEM India",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "TOSTEM India | Leading Aluminium Windows & Doors Manufacturer",
    description:
      "TOSTEM brings Japanese innovation to India with premium aluminium windows and doors.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
