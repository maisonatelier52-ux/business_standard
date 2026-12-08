import { PolicyPage } from "@/components/PolicyPage";
import { siteConfig, publisher } from "@/lib/site";


const title = "Ownership & Funding";
const description = "Who publishes BusinessStandard.org, who is responsible for it and how it is funded.";
const url = `${siteConfig.url}/ownership-and-funding`;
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

export default function OwnershipPage() {
  const facts = [
    publisher.legalName && `Legal entity: ${publisher.legalName}.`,
    publisher.owner && `Owner: ${publisher.owner}.`,
    publisher.registeredAddress && `Registered address: ${publisher.registeredAddress}.`,
    publisher.responsibleEditor && `Responsible editor: ${publisher.responsibleEditor}.`,
  ].filter(Boolean);
  const relationships = publisher.commercialRelationships || [];
  return (
    <PolicyPage
      eyebrow="Transparency"
      title="Ownership & Funding"
      updated="December 8, 2026"
      contactEmail={siteConfig.emails.editor}
      intro="Readers should know who publishes this site, who answers for it and how it is paid for."
      sections={[
        { heading: "Publisher", body: [
          `${siteConfig.name} (BusinessStandard.org) is published by the Business Standard Editorial Desk. Articles carry the byline of a named topic editor role or the Editorial Desk; these are organisational bylines, not individual reporters.`,
          ...(facts.length ? facts : ["The publisher has not yet listed the legal entity, owner or registered address on this page."]),
        ] },
        { heading: "Funding", body: [publisher.funding || "The publisher has not yet listed the site's funding sources on this page."] },
        { heading: "Commercial relationships", body: relationships.length
          ? ["The publisher lists these paid, sponsored or materially supported relationships:", ...relationships]
          : ["The publisher has not yet listed any paid, sponsored or materially supported relationships on this page."] },
        { heading: "Contact", body: [`Questions about ownership, funding or commercial relationships: ${siteConfig.emails.editor}. Advertising and sponsorship enquiries: ${siteConfig.emails.advertising}.`] },
      ]}
    />
  );
}
