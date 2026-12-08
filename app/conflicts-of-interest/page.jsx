import { PolicyPage } from "@/components/PolicyPage";
import { siteConfig } from "@/lib/site";


const title = "Conflicts of Interest Policy";
const description = "How BusinessStandard.org handles financial, personal and commercial conflicts of interest.";
const url = `${siteConfig.url}/conflicts-of-interest`;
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
    images: [{ url: `${siteConfig.url}/og/home.webp`, width: 1200, height: 630, alt: `${siteConfig.name}` }],
  },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: [`${siteConfig.url}/og/home.webp`] },
};

export default function ConflictsPage() {
  return (
    <PolicyPage
      eyebrow="Accountability"
      title="Conflicts of Interest Policy"
      updated="December 8, 2026"
      contactEmail={siteConfig.emails.editor}
      intro="A reader should be able to judge whether anyone involved in a story has a stake in it."
      sections={[
        { heading: "What counts as a conflict", body: ["A conflict exists when an editor or contributor, or a close family member, holds a financial interest in, is employed by, or has a business or personal relationship with a person, company or organisation covered in an article."] },
        { heading: "What is expected", body: ["Editors and contributors are expected to disclose any such interest to the Editorial Desk before work on a story begins. Where a conflict cannot be removed, the person should not write, edit or approve that story, or the article should state the relationship."] },
        { heading: "Commercial relationships", body: ["Paid, sponsored or materially supported relationships that affect coverage are listed on the Ownership & Funding page. Readers who believe an article is influenced by an undisclosed relationship can write to " + siteConfig.emails.editor + "."] },
        { heading: "Reporting a concern", body: ["Send the article URL and a description of the concern to " + siteConfig.emails.editor + ". Substantiated concerns lead to a disclosure, a correction or removal, and are recorded in the Corrections Log where they change the published text."] },
      ]}
    />
  );
}
