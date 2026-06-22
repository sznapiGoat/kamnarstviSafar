import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/content";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kamnářství a kominictví Michal Šafář | Krby, kachlová kamna a komíny",
  description:
    "Stavíme a opravujeme krby, kachlová kamna, sporáky a komíny. Vložkování, čištění a revize komínů. Rodinná tradice od roku 1990, Všechovice a okolí.",
  keywords: [
    "kamnářství",
    "kominictví",
    "krby",
    "kachlová kamna",
    "sporáky",
    "vložkování komínů",
    "čištění komínů",
    "revize komínů",
    "Všechovice",
  ],
  authors: [{ name: company.owner }],
  openGraph: {
    title: "Kamnářství a kominictví Michal Šafář",
    description:
      "Krby, kachlová kamna, sporáky a komíny. Řemeslo s tradicí od roku 1990.",
    type: "website",
    locale: "cs_CZ",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: `${company.owner} – Kamnářství a kominictví`,
  founder: company.owner,
  foundingDate: String(company.founded),
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressCountry: "CZ",
  },
  areaServed: "Všechovice a okolí",
  knowsAbout: ["Kamnářství", "Kominictví", "Zednictví"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
