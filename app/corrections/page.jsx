import { PolicyPage } from "@/components/PolicyPage";
import { siteConfig } from "@/lib/site";

const title = "Corrections Policy";
const description = "How BusinessStandard.org handles corrections and updates.";
const url = `${siteConfig.url}/corrections`;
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
export default function CorrectionsPage() {
  return <PolicyPage eyebrow="Accountability" title="Corrections Policy" intro="Accuracy is a continuing obligation. We correct the public record clearly and preserve enough context for readers to understand the change." contactEmail={siteConfig.emails.corrections} sections={[
    { heading: "How to report an error", body: [`Send the article URL, the statement at issue and any supporting public document to ${siteConfig.emails.corrections}. We review specific, evidence-based requests regardless of the sender's viewpoint.`] },
    { heading: "What happens next", body: ["The editor checks the cited source, the article's evidence trail and relevant new information. We may contact the requester for clarification. A material factual error is corrected promptly after verification."] },
    { heading: "How changes are labeled", body: ["Substantive corrections include a dated note describing the original problem and the corrected information. Developing-story updates are marked by the review date. Clarifications explain wording that was accurate but materially incomplete or ambiguous."] },
  ]} />;
}
