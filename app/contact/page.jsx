import { PolicyPage } from "@/components/PolicyPage";
import { siteConfig } from "@/lib/site";

const title = "Contact";
const description = "Contact the BusinessStandard.org editorial team.";
const url = `${siteConfig.url}/contact`;
const socialTitle = `${title} | ${siteConfig.name}`;

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title: socialTitle,
    description,
    url,
    siteName: siteConfig.name,
    locale: "en_US",
    alternateLocale: ["en_GB", "en_AE"],
    images: [{ url: `${siteConfig.url}/og/home.webp`, width: 1200, height: 630, alt: `${siteConfig.name} — Independent news for an informed America` }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: [`${siteConfig.url}/og/home.webp`],
  },
};
export default function ContactPage() {
  return <PolicyPage eyebrow="Contact" title="Contact Business Standard" intro="For corrections, source documents, rights questions or general editorial correspondence, email businessstandard68@gmail.com." sections={[
    { heading: "How to reach us", body: ["Email the Business Standard Editorial Desk at businessstandard68@gmail.com. This one address handles corrections, news tips, source documents, rights and permissions, advertising and sponsorship questions, and general enquiries."] },
    { heading: "Corrections and tips", body: ["For a correction, include the page URL, the exact passage and evidence supporting the requested change. For a news tip, explain why it matters to U.S. readers and provide public records when available."] },
    { heading: "Rights and permissions", body: ["For republication or image questions, identify the article and proposed use. A link to the site does not require permission, but substantial reproduction does."] },
    { heading: "Security", body: ["Ordinary email is not a secure channel for highly sensitive material. Do not send passwords, financial account information, medical records or confidential legal documents."] },
  ]} />;
}
