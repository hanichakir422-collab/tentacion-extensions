import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tentacionextensions.com"),
  icons: {
    icon: [
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/favicon.ico", type: "image/x-icon" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    shortcut: "/icons/favicon.ico",
  },
  title: {
    default: "Tentacion Extensions | Extensiones de pelo natural en La Jonquera",
    template: "%s | Tentacion Extensions",
  },
  description:
    "Especialistas en extensiones de pelo natural, Tape-In, Queratina, Nano Rings y tratamientos premium en La Jonquera, Girona. Consulta gratuita. Tel: 972 55 44 27",
  keywords: [
    "extensiones de cabello Girona",
    "extensiones premium La Jonquera",
    "peluquería lujo Girona",
    "extensiones naturales España",
    "extensiones de pelo La Jonquera",
    "peluquería extensiones Girona",
    "extensiones capilares Figueres",
    "salón extensiones La Jonquera",
    "peluquería cerca frontera francesa",
    "tape-in La Jonquera",
    "extensiones queratina Girona",
    "nano rings extensiones",
    "botox capilar Girona",
    "balayage extensiones La Jonquera",
  ],
  authors: [{ name: "Tentacion Extensions" }],
  creator: "Tentacion Extensions",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://tentacionextensions.com",
    siteName: "Tentacion Extensions",
    title: "Tentacion Extensions | Extensiones de pelo natural en La Jonquera",
    description:
      "Especialistas en extensiones de pelo natural, Tape-In, Queratina y Nano Rings en La Jonquera, Girona.",
    images: [
      {
        url: "/images/tentacion/hero.png",
        width: 1200,
        height: 630,
        alt: "Tentacion Extensions - Peluqueria en La Jonquera",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentacion Extensions | La Jonquera",
    description: "Extensiones de pelo natural. La Jonquera, Girona.",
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
  alternates: {
    canonical: "https://tentacionextensions.com",
    languages: {
      "es-ES": "https://tentacionextensions.com",
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Peluqueria Tentacion Extensions",
  description:
    "Especialistas en extensiones de pelo natural en La Jonquera, Girona. Tape-in, queratina, nano rings.",
  url: "https://tentacionextensions.com",
  telephone: "+34972554427",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Carrer Major, 116",
    addressLocality: "La Jonquera",
    addressRegion: "Girona",
    postalCode: "17700",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.4193,
    longitude: 2.8656,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "14:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "83",
    bestRating: "5",
    worstRating: "1",
  },
  priceRange: "€€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, Credit Card",
  areaServed: [
    { "@type": "City", name: "La Jonquera" },
    { "@type": "City", name: "Figueres" },
    { "@type": "City", name: "Girona" },
    { "@type": "City", name: "Perpignan" },
  ],
  sameAs: [
    "https://www.tiktok.com/@tentacionextensions",
    "https://www.instagram.com/tentacionextensions",
    "https://www.facebook.com/tentacionextensions",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${inter.variable} ${playfair.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="font-sans bg-ivory text-charcoal antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
