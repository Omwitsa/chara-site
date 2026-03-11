import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chara Love The Beauty",
  description: "Your ritual of beauty begins here. Indulge your skin with handcrafted, eco-luxury essentials for your most natural self",
  keywords: ["skincare", "beauty", "ocean", "luxury", "refinement", "chara", "cosmetics"],
  authors: [{ name: "Chara" }],
  creator: "Chara",
  publisher: "Chara",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/logos/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/logos/favicon.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/logos/favicon.png",
    apple: "/logos/favicon.png",
  },
  openGraph: {
    title: "Chara Love The Beauty - Immerse Yourself in Refinement",
    description: "Your ritual of beauty begins here. Indulge your skin with handcrafted, eco-luxury essentials for your most natural self.",
    url: "https://charabeauty.co.ke",
    siteName: "Chara Love The Beauty",
    images: [
      {
        url: "/images/banners/ocean.jpg",
        width: 1200,
        height: 630,
        alt: "Chara ocean-inspired skincare products - Immerse yourself in refinement",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chara Love The Beauty - Immerse Yourself in Refinement",
    description: "Your ritual of beauty begins here. Indulge your skin with handcrafted, eco-luxury essentials for your most natural self.",
    images: ["/images/banners/ocean.jpg"],
    creator: "@chara",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
        {children}
      </body>
    </html>
  );
}
