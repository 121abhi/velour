import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velour Perfume - Awaken Your Senses",
  description: "Luxurious fragrances that tell your unique story. Shop Aqua, Savage, Zyris and more. Free delivery available.",
  keywords: ["perfume", "fragrance", "velour", "luxury perfume india", "aqua", "savage", "zyris"],
  openGraph: {
    title: "Velour Perfume",
    description: "Awaken your senses with our luxurious fragrances.",
    url: "https://velourperfume.com",
    siteName: "Velour Perfume",
    type: "website",
  },
  robots: {index: true, follow: true},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Preconnect speeds up Google Fonts load */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Accessibility: lets keyboard users skip the navbar */}
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}