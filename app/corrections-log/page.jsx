import { PolicyPage } from "@/components/PolicyPage";
import { siteConfig } from "@/lib/site";
import corrections from "../../public/data/corrections-log.json" with { type: "json" };

const title = "Corrections Log";
const description = "A public record of corrections and substantive updates published on BusinessStandard.org.";
const url = `${siteConfig.url}/corrections-log`;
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

export default function CorrectionsLogPage() {
  const entries = [...(corrections.entries || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return (
    <PolicyPage
      eyebrow="Accountability"
      title="Corrections Log"
      updated="December 8, 2026"
      contactEmail={siteConfig.emails.corrections}
      intro="Every correction and substantive update is recorded here with its date, the article affected and what changed."
      sections={entries.length
        ? entries.map((entry) => ({ heading: `${entry.date} — ${entry.title}`, body: [entry.change, entry.url ? `Article: ${siteConfig.url}${entry.url}` : ""].filter(Boolean) }))
        : [{ heading: "Entries", body: ["No corrections have been entered in this log yet. To report an error, see the Corrections Policy or email " + siteConfig.emails.corrections + "."] }]}
    />
  );
}
