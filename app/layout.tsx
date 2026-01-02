import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boucherie Lenoël | Artisan Boucher Charcutier Traiteur à Granville",
  description: "Boucherie Lenoël à Granville (50). Viandes de qualité, charcuterie maison, plats traiteur et rôtisserie. Commandez en ligne ou demandez un devis.",
  authors: [{ name: "Boucherie Lenoël" }],
  keywords: ["boucherie granville", "charcuterie granville", "traiteur manche", "viande locale", "boucherie lenoel"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://boucherie-lenoel.fr",
    siteName: "Boucherie Lenoël",
    title: "Boucherie Lenoël - Tradition & Qualité à Granville",
    description: "Découvrez nos viandes d'exception et notre service traiteur pour vos événements.",
    images: [
      {
        url: "/og-image.jpg", // A placeholder
        width: 1200,
        height: 630,
        alt: "Boucherie Lenoël Vitrine",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ButcherShop",
              "name": "Boucherie Lenoël",
              "image": "https://boucherie-lenoel.fr/og-image.jpg",
              "@id": "https://boucherie-lenoel.fr",
              "url": "https://boucherie-lenoel.fr",
              "telephone": "+33233500000",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "28 Rue Lecampion",
                "addressLocality": "Granville",
                "postalCode": "50400",
                "addressCountry": "FR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 48.837,
                "longitude": -1.595
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  "opens": "08:15",
                  "closes": "13:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  "opens": "15:00",
                  "closes": "19:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Sunday",
                  "opens": "08:30",
                  "closes": "12:30"
                }
              ],
              "priceRange": "$$"
            })
          }}
        />
      </body>
    </html>
  );
}
