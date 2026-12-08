import { PolicyPage } from "@/components/PolicyPage";
import { siteConfig } from "@/lib/site";


const title = "Advertising and Sponsorship Policy";
const description = "How BusinessStandard.org separates advertising, sponsored content and client features from independent editorial coverage.";
const url = `${siteConfig.url}/advertising-and-sponsorship`;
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

export default function AdvertisingPage() {
  return (
    <PolicyPage
      eyebrow="Accountability"
      title="Advertising and Sponsorship Policy"
      updated="December 8, 2026"
      contactEmail={siteConfig.emails.advertising}
      intro="A reader should be able to judge whether anyone involved in a story has a stake in it."
      sections={[
        { heading: "Editorial independence", body: ["Advertisers, sponsors and commercial partners do not review, approve or influence the selection, wording or timing of independent editorial coverage."] },
        { heading: "Labelling", body: ["Any article that is paid for, sponsored or produced in a commercial arrangement carries a visible Sponsored label and a note naming the sponsor. Articles without that label are editorial content."] },
        { heading: "Client and commissioned features", body: ["Features prepared for a named client or subject are identified as such on the page. Claims in these features are held to the same sourcing and correction standards as other articles, and unverified claims are marked as the client's own account."] },
        { heading: "Advertising", body: ["Advertisements, if displayed, are kept visually separate from editorial content and do not use the site's editorial format labels."] },
        { heading: "Affiliate and referral links", body: ["If a link earns the publisher a commission, the page states so beside the link."] },
        { heading: "Questions and concerns", body: ["Readers who believe a page is commercial but unlabelled can write to " + siteConfig.emails.advertising + ". Substantiated concerns lead to a label, a correction or removal."] },
      ]}
    />
  );
}
