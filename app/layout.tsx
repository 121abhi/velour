// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import CartDrawer from "./components/CartDrawer";

export const metadata: Metadata = {
  title: "Velour Perfume — Awaken Your Senses",
  description:
    "Luxurious fragrances that tell your unique story. Shop Aqua, Savage, Zyris and more. Premium oil concentration. Made for India.",
  keywords: ["perfume", "fragrance", "velour", "luxury perfume india", "aqua", "savage", "zyris"],
  openGraph: {
    title: "Velour Perfume",
    description: "The art of fragrance. Awaken your senses.",
    url: "https://velourperfume.com",
    siteName: "Velour Perfume",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <CartProvider>
          <CartDrawer />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}