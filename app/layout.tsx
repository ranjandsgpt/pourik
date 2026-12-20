import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Pourik: custom tumblers, bottles and home decor",
  description:
    "Pourik makes custom tumblers, bottles, home decor and gifts, personalised one by one. The store is coming soon.",
  metadataBase: new URL("https://www.pourik.com"),
  openGraph: {
    title: "Pourik: custom tumblers, bottles and home decor",
    description:
      "Custom tumblers, bottles, home decor and gifts, personalised one by one. Coming soon.",
    url: "https://www.pourik.com",
    siteName: "Pourik",
    type: "website",
    locale: "en_IN",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: site.url,
  logo: `${site.url}/icon`,
  email: site.email,
  address: [
    { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
    { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  ],
  ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.href) }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
