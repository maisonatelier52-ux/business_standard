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
  const { editor, corrections, tips, advertising } = siteConfig.emails;
  return <PolicyPage eyebrow="Contact" title="Contact Business Standard" intro={`For editorial correspondence, email ${editor}. For corrections, news tips and advertising enquiries, use the dedicated addresses below.`} contactEmail={editor} sections={[
    { heading: "How to reach us", body: [
      `Editorial team, general enquiries, source documents, rights and permissions: ${editor}`,
      `Corrections and factual errors: ${corrections}`,
      `News tips and documents: ${tips}`,
      `Advertising and sponsorship enquiries: ${advertising}`,
    ] },
    { heading: "Corrections and tips", body: [`For a correction, email ${corrections} with the page URL, the exact passage and evidence supporting the requested change. For a news tip, email ${tips}, explain why it matters to U.S. readers and provide public records when available.`] },
    { heading: "Advertising and sponsorship", body: [`Commercial enquiries go to ${advertising}. Advertising and sponsorship do not influence independent editorial coverage; see the Advertising & Sponsorship policy for how commercial content is labelled.`] },
    { heading: "Rights and permissions", body: ["For republication or image questions, identify the article and proposed use. A link to the site does not require permission, but substantial reproduction does."] },
    { heading: "Security", body: ["Ordinary email is not a secure channel for highly sensitive material. Do not send passwords, financial account information, medical records or confidential legal documents."] },
  ]} />;
}
