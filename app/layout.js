import { Baloo_2, Nunito, Caveat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import ParallaxBlobs from "@/components/ParallaxBlobs";
import { siteConfig } from "@/data/siteConfig";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
});

// --- SEO: sensible site-wide defaults, overridden per-page below ---
export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Custom Kids' Furniture, UAE`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "kids furniture UAE",
    "custom kids bedroom furniture Sharjah",
    "bunk beds UAE",
    "children furniture manufacturer",
    "Najmat Al Sajaa Carpentry",
    "custom wardrobes kids room",
  ],
  openGraph: {
    title: `${siteConfig.name} | Custom Kids' Furniture, UAE`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: ["/logo.jpg"],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Custom Kids' Furniture, UAE`,
    description: siteConfig.description,
    images: ["/logo.jpg"],
  },
  icons: {
    icon: "/logo.jpg",
  },
};

export default function RootLayout({ children }) {
  // JSON-LD structured data helps Google understand this is a local
  // furniture manufacturer business, which supports local SEO / maps.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: siteConfig.name,
    parentOrganization: siteConfig.parentCompany,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.whatsappDisplay,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.location.line2,
      addressLocality: "Sharjah",
      addressCountry: "AE",
    },
  };

  return (
    <html lang="en" className={`${baloo.variable} ${nunito.variable} ${caveat.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgress />
        <ParallaxBlobs />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
