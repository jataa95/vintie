import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import { BagDrawer, Toast } from "@/components/bag-drawer";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vintie | Menswear store in Yaba, Lagos",
    template: "%s | Vintie",
  },
  description: site.description,
  keywords: ["Vintie", "menswear Lagos", "polo shirts Lagos", "Yaba clothing store", "henley", "men's clothing Nigeria"],
  openGraph: {
    type: "website",
    siteName: "Vintie",
    locale: "en_NG",
    images: [{ url: "/media/products/lifestyle-full.webp", width: 1600, height: 2133, alt: "Vintie Jacquard Dash Tee" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Vintie",
  url: site.url,
  telephone: `+${site.phoneIntl}`,
  image: `${site.url}/media/products/lifestyle-full.webp`,
  sameAs: [site.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, Sabo`,
    addressLocality: "Yaba, Lagos",
    addressCountry: "NG",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "20:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "13:00", closes: "20:00" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${archivo.variable} ${instrument.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <BagDrawer />
        <Toast />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
