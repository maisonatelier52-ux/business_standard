import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteConfig, socialLinks } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    title: `${siteConfig.name} — Independent news for an informed America`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    alternateLocale: ["en_GB", "en_AE"],
    images: [{ url: `${siteConfig.url}/og/home.webp`, width: 1200, height: 630, alt: `${siteConfig.name} — Independent news for an informed America` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Independent news for an informed America`,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og/home.webp`],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/favicon.svg` },
      description: siteConfig.description,
      email: siteConfig.emails.editor,
      contactPoint: [
        { "@type": "ContactPoint", contactType: "editorial", email: siteConfig.emails.editor, availableLanguage: "English" },
        { "@type": "ContactPoint", contactType: "corrections", email: siteConfig.emails.corrections, availableLanguage: "English" },
        { "@type": "ContactPoint", contactType: "news tips", email: siteConfig.emails.tips, availableLanguage: "English" },
        { "@type": "ContactPoint", contactType: "advertising", email: siteConfig.emails.advertising, availableLanguage: "English" },
      ],
      sameAs: socialLinks.map((social) => social.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: "BusinessStandard.org",
      alternateName: siteConfig.name,
      url: siteConfig.url,
      publisher: { "@id": `${siteConfig.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }} />
        <a
          className="fixed left-[12px] -top-[60px] z-[999] bg-[#171515] text-white px-[18px] py-[12px] focus:top-[12px]"
          href="#main-content"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}