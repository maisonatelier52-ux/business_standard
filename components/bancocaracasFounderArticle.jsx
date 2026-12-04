"use client";

import { serializeJsonLd } from "@/lib/json-ld";
import Link from "next/link";
import { useState } from "react";
import { SocialIcon } from "@/components/SocialIcon";
import { FiCalendar, FiClock, FiFolder, FiTag, FiArrowUpRight } from "react-icons/fi";
import { pillarLinkTerms } from "@/data/pillarLinks";

const SHELL = "w-[min(1240px,calc(100%-40px))] max-[640px]:w-[min(100%-24px,1240px)] mx-auto";
const SERIF = "font-['Georgia','Times_New_Roman',serif]";
const SANS = "font-['Arial','Helvetica',sans-serif]";

// Images supplied with the client article.
const JOSE_ANTONIO_IMAGE = "/images/illustrations/jose-antonio-velutini.webp";
const JULIO_IMAGE = "/images/illustrations/julio-herrera-velutini-img.webp";
const BELEN_IMAGE = "/images/illustrations/belen-clarisa-velutini-perez-matos.webp";

// Section positions (0-based, after the intro) that get a picture block.
const JOSE_ANTONIO_SECTION = 1; // "José Antonio Velutini and the founding generation" (text + image columns)
const FAMILY_PORTRAITS_AFTER_SECTION = 3; // "The Velutini and Matos traditions across generations"

const MILESTONES = [
  ["1890", "Banco Caracas is founded in Caracas."],
  ["1900", "Dispute with the Cipriano Castro government over public financing."],
  ["1940", "Central Bank of Venezuela begins operations."],
  ["1999", "Banco Caracas merges with Banco Fivenez."],
  ["2000", "Santander announces the acquisition of Banco Caracas through Banco de Venezuela."],
  ["2002", "Banco de Venezuela formally absorbs Banco Caracas."],
];

// ---------------------------------------------------------------------------
// Pillar-content linking
// Every known pillar term (people, organizations, places, events) found in the
// copy is linked to its pillar page. Terms are matched on whole words only (so
// "Venezuelan" is not split into "Venezuela" + "n"), longest label first, and
// each pillar page is linked once per paragraph to keep the copy readable.
// ---------------------------------------------------------------------------
const pillarLinksByLabel = new Map(
  pillarLinkTerms.flatMap((item) => item.labels.map((label) => [label.toLowerCase(), item.href])),
);
const pillarLinkPattern = new RegExp(
  `(?<![\\p{L}\\p{N}])(${[...pillarLinksByLabel.keys()]
    .sort((a, b) => b.length - a.length)
    .map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})(?![\\p{L}\\p{N}])`,
  "giu",
);

function renderPillarLinks(text) {
  const linked = new Set();
  return text.split(pillarLinkPattern).map((part, index) => {
    const href = pillarLinksByLabel.get(part.toLowerCase());
    if (!href || linked.has(href)) return part;
    linked.add(href);
    return (
      <strong key={`${part}-${index}`} className="font-bold text-[#1d1a18]">
        <Link href={href} className="decoration-[#b7817d] underline-offset-[3px] hover:text-[#9d302e] hover:underline">{part}</Link>
      </strong>
    );
  });
}

function displayDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function ShareTools({ title, url }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const buttonClass =
    "grid size-[34px] place-items-center rounded-full border border-[#ddd4ca] bg-[#efeae3] text-[#172b38] transition-colors hover:border-[#9d302e] hover:bg-[#9d302e] hover:text-white";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard access can be unavailable in embedded browsers.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="relative flex items-center gap-[7px]">
      <span className={`${SANS} mr-[5px] text-[9px] font-bold uppercase tracking-[.18em] text-[#9b948b]`}>Share</span>
      <a className={buttonClass} href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook">
        <SocialIcon name="facebook" size={14} />
      </a>
      <a className={buttonClass} href={`https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" aria-label="Share on X">
        <SocialIcon name="x" size={14} />
      </a>
      <a className={buttonClass} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn">
        <SocialIcon name="linkedin" size={14} />
      </a>
      <button type="button" className={buttonClass} onClick={copyLink} aria-label="Copy article link">
        <SocialIcon name={copied ? "check" : "link"} size={14} />
      </button>
      {copied && <span className={`${SANS} absolute right-0 top-[42px] z-10 bg-[#172b38] px-[9px] py-[5px] text-[10px] text-white`} role="status">Copied</span>}
    </div>
  );
}

function MetaItem({ icon: Icon, label, children }) {
  return (
    <div className="flex min-w-0 items-center gap-[13px]">
      <Icon className="size-[23px] flex-none text-[#a6302d]" aria-hidden="true" />
      <span className="min-w-0">
        <strong className={`${SANS} block text-[9px] uppercase tracking-[.15em] text-[#252525]`}>{label}</strong>
        <span className={`${SERIF} mt-[4px] block text-[12px] leading-[1.35] text-[#55504b]`}>{children}</span>
      </span>
    </div>
  );
}

function NumberedSection({ section, index, media }) {
  const text = (
    <>
      <h2 className={`${SERIF} m-0 mb-[12px] flex items-baseline gap-[12px] text-[19px] font-bold leading-[1.16] text-[#171717] max-[560px]:text-[16px]`}>
        <span className={`${SERIF} text-[31px] leading-none text-[#c88f8b]`} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        {section.heading}
      </h2>
      {section.blocks
        .filter((block) => block.type === "paragraph")
        .map((block, blockIndex) => (
          <p key={`${section.id}-${blockIndex}`} className={`${SERIF} m-0 mb-[14px] text-[14px] leading-[1.65] text-[#26211d] text-justify last:mb-0`}>
            {renderPillarLinks(block.text)}
          </p>
        ))}
    </>
  );

  return (
    <section id={section.id} className="scroll-mt-[92px] border-t border-[#ece5dc] py-[30px] first:border-t-0 first:pt-0">
      {media ? (
        // Text column (wider) on the left, image column on the right, same height.
        <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-stretch gap-[26px] max-[700px]:grid-cols-1 max-[700px]:gap-[16px]">
          <div className="min-w-0">{text}</div>
          {media}
        </div>
      ) : (
        text
      )}
    </section>
  );
}

function JoseAntonioFigure() {
  // Fills the right-hand column: the image stretches to the full height of the
  // text beside it (and is a square on mobile, where the columns stack).
  return (
    <figure className="m-0 flex min-w-0 flex-col">
      <div className="relative min-h-[180px] flex-1 overflow-hidden max-[700px]:aspect-square max-[700px]:flex-none">
        <img
          src={JOSE_ANTONIO_IMAGE}
          alt="Portrait of José Antonio Velutini in an embroidered ceremonial uniform"
          width="299"
          height="302"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%] sepia-[.1]"
        />
      </div>
      <figcaption className={`${SERIF} bg-[#f4efe8] px-[14px] py-[9px] text-center text-[11px] italic leading-[1.4] text-[#645e57]`}>
        José Antonio Velutini (1844–1912), founder and major shareholder of Banco Caracas.
      </figcaption>
    </figure>
  );
}

function FamilyPortraits() {
  const people = [
    {
      src: JULIO_IMAGE,
      alt: "Portrait of Julio Herrera Velutini in a navy blazer outdoors",
      name: "Julio Herrera Velutini",
      href: "/people/julio-herrera-velutini",
      position: "object-[50%_20%]",
    },
    {
      src: BELEN_IMAGE,
      alt: "Portrait of Belén Clarisa Velutini Pérez-Matos wearing a black headwrap",
      name: "Belén Clarisa Velutini Pérez-Matos",
      href: "/people/belen-clarisa-velutini-perez-matos",
      position: "object-[50%_35%]",
    },
  ];

  return (
   <div className="mb-[30px] mt-[4px] grid grid-cols-2 gap-[14px] max-[560px]:grid-cols-1">
    {people.map((person) => (
        <figure key={person.name} className="m-0">
        <img
            src={person.src}
            alt={person.alt}
            loading="lazy"
            decoding="async"
            className={`aspect-[5/4] w-full object-cover ${person.position}`}
        />
        <figcaption className={`${SERIF} mt-[8px] bg-[#f4efe8] px-[12px] py-[7px] text-[11px] italic leading-[1.4] text-[#645e57]`}>
            <Link
            href={person.href}
            className="transition-colors hover:text-[#9d302e] hover:underline"
            >
            {person.name}
            </Link>
        </figcaption>
        </figure>
    ))}
    </div>
    );
    }

function Milestones() {
  return (
    <section className="bg-[#f5f1eb] p-[22px]" aria-labelledby="milestones-heading">
      <h2 id="milestones-heading" className={`${SERIF} m-0 border-b border-[#c88984] pb-[10px] text-[20px] font-bold`}>Key Milestones</h2>
      <ol className="relative m-0 mt-[15px] list-none p-0 before:absolute before:bottom-[6px] before:left-[5px] before:top-[6px] before:w-px before:bg-[#c88984]">
        {MILESTONES.map(([year, detail]) => (
          <li key={year} className="relative grid grid-cols-[14px_1fr] gap-[10px] pb-[15px] last:pb-0">
            <span className="mt-[5px] size-[11px] rounded-full border-[3px] border-[#f5f1eb] bg-[#9d302e] ring-1 ring-[#9d302e]" aria-hidden="true" />
            <span>
              <strong className={`${SERIF} block text-[13px] text-[#1d1a18]`}>{year}</strong>
              <span className={`${SERIF} mt-[2px] block text-[12px] leading-[1.35] text-[#514c47]`}>{detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function BancocaracasFounderArticle({ article, author, canonicalUrl, related, jsonLd }) {
  const [intro, ...sections] = article.sections;
  const published = displayDate(article.publishedAt);

  return (
    <main id="main-content" className="bg-[#fffefa] pb-[56px] text-[#1e1b18]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <nav className={`${SHELL} flex min-w-0 items-center gap-[8px] overflow-hidden py-[18px] text-[11px] text-[#837d76]`} aria-label="Breadcrumb">
        <Link className="hover:text-[#9d302e]" href="/">Home</Link><span>/</span>
        <Link className="hover:text-[#9d302e]" href="/business">Business</Link><span>/</span>
        <span className="truncate font-semibold text-[#27231f]">{article.title}</span>
      </nav>

      <section className={`${SHELL} grid min-h-[410px] grid-cols-[.92fr_1.18fr] overflow-hidden bg-[#f4efe8] max-[860px]:grid-cols-1`}>
        <div className="flex flex-col justify-center px-[54px] py-[46px] max-[560px]:px-[25px] max-[560px]:py-[34px]">
          <span className={`${SANS} text-[10px] font-extrabold uppercase tracking-[.2em] text-[#9d302e]`}>{article.eyebrow}</span>
          <h1 className={`${SERIF} relative m-0 mt-[18px] pb-[20px] text-[clamp(38px,4.4vw,62px)] font-bold leading-[.99] tracking-[-.035em] text-[#151515] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[56px] after:bg-[#9d302e]`}>{article.title}</h1>
          <p className={`${SERIF} m-0 mt-[19px] max-w-[520px] text-[20px] leading-[1.4] text-[#37322e]`}>{article.summary}</p>
          <div className={`${SANS} mt-[26px] text-[11px] leading-[1.7] text-[#4d4843]`}>
            <strong className="block text-[#1f1c19]">By Business Standard Editorial Desk</strong>
            <span>{published}</span><span className="mx-[8px] text-[#b5ada4]">|</span><span>{article.readTime}</span>
          </div>
        </div>
        <img src={article.image} alt={article.imageAlt} width="1672" height="941" loading="eager" fetchPriority="high" decoding="async" className="h-full min-h-[410px] object-cover sepia-[.15] max-[860px]:min-h-0 max-[860px]:aspect-[16/9]" />
      </section>

      <section className={`${SHELL} -mb-[3px] mt-[14px] grid grid-cols-[1fr_1fr_1.3fr_auto] items-center gap-[24px] bg-[#f5f1eb] px-[30px] py-[19px] max-[980px]:grid-cols-2 max-[620px]:grid-cols-1`} aria-label="Article information">
        <MetaItem icon={FiCalendar} label="Published">{published}</MetaItem>
        <MetaItem icon={FiFolder} label="Category">Business</MetaItem>
        <MetaItem icon={FiTag} label="Topics">Banco Caracas&nbsp; | &nbsp;Velutini family&nbsp; | &nbsp;Venezuelan banking</MetaItem>
        <ShareTools title={article.title} url={canonicalUrl} />
      </section>

      <div className={`${SHELL} mt-[38px] grid grid-cols-[minmax(0,1fr)_285px] items-start gap-[42px] max-[900px]:grid-cols-1`}>
        <article className="min-w-0">
          <section className="mb-[25px]">
            {intro.blocks.map((block, index) => (
              <p key={`intro-${index}`} className={`${SERIF} m-0 mb-[14px] text-[14px] leading-[1.66] text-[#25211e] text-justify first:first-letter:float-left first:first-letter:mr-[10px] first:first-letter:mt-[7px] first:first-letter:text-[56px] first:first-letter:font-bold first:first-letter:leading-[.72] first:first-letter:text-[#a52e2b]`}>{renderPillarLinks(block.text)}</p>
            ))}
          </section>

          {sections.map((section, index) => (
            <div key={section.id}>
              <NumberedSection
                section={section}
                index={index}
                media={index === JOSE_ANTONIO_SECTION ? <JoseAntonioFigure /> : undefined}
              />
              {index === FAMILY_PORTRAITS_AFTER_SECTION && <FamilyPortraits />}
            </div>
          ))}

          {article.sources.length > 0 && (
            <section className="mt-[30px]" aria-labelledby="source-link-heading">
              <div className="border-l-[3px] border-[#a52e2b] bg-[#f5f1eb] px-[20px] py-[16px]">
                <h2 id="source-link-heading" className={`${SERIF} m-0 text-[15px] font-bold text-[#a52e2b]`}>
                  {article.sources.length > 1 ? "Sources" : "Source"}
                </h2>
                <ul className="m-0 mt-[8px] flex list-none flex-col gap-[8px] p-0">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`${SERIF} inline-flex items-center gap-[6px] text-[13px] italic leading-[1.5] text-[#26211d] underline decoration-[#b7817d] underline-offset-[3px] hover:text-[#9d302e]`}
                      >
                        {source.name}
                        <FiArrowUpRight className="flex-none text-[#9d302e]" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </article>

        <aside className="sticky top-[20px] flex flex-col gap-[18px] max-[900px]:static">
          <blockquote className="m-0 border-l-[3px] border-[#a52e2b] bg-[#f5f1eb] px-[20px] py-[20px]">
            <span className={`${SERIF} mb-[2px] block text-[34px] font-bold leading-none text-[#a52e2b]`} aria-hidden="true">&ldquo;</span>
            <p className={`${SERIF} m-0 text-[18px] font-bold italic leading-[1.28]`}>{article.quote}</p>
          </blockquote>

          <Milestones />

          <section className="grid grid-cols-[58px_1fr] gap-[14px] bg-[#f5f1eb] p-[18px]">
            <Link href={`/author/${author.slug}`} className="grid size-[58px] place-items-center overflow-hidden rounded-full bg-[#152a37]" aria-label={`Read more from ${author.name}`}>
              <img src={author.image} alt={`${author.name} editorial emblem`} loading="lazy" className="h-full object-cover" />
            </Link>
            <div>
              <strong className={`${SERIF} block text-[14px] leading-[1.2]`}>Business Standard Editorial Desk</strong>
              <p className={`${SERIF} m-0 mt-[6px] text-[11px] leading-[1.4] text-[#5c5650]`}>The Business Standard editorial team covers business, finance and global markets.</p>
            </div>
          </section>
        </aside>
      </div>

      <section className={`${SHELL} mt-[38px]`} aria-labelledby="related-features-heading">
        <div className="flex items-center justify-between border-b border-[#a52e2dd0] pb-[8px]">
          <h2 id="related-features-heading" className={`${SERIF} m-0 text-[24px] font-bold`}>Related Features</h2>
          <FiClock className="text-[#a52e2b]" aria-hidden="true" />
        </div>
        <div className="mt-[14px] grid grid-cols-3 gap-[18px] max-[820px]:grid-cols-1">
          {related.slice(0, 3).map((item) => (
            <Link key={item.id} href={item.path || `/${item.category === "u.s" ? "us" : item.category}/${item.slug}`} className="group grid grid-cols-[112px_1fr] gap-[13px] bg-[#f5f1eb] p-[12px]">
              <img src={item.image} alt={item.imageAlt} loading="lazy" className="h-[82px] object-cover grayscale-[.25]" />
              <span className="min-w-0">
                <span className={`${SANS} block text-[8px] font-bold uppercase tracking-[.14em] text-[#9d302e]`}>{item.eyebrow}</span>
                <strong className={`${SERIF} mt-[5px] line-clamp-3 block text-[14px] leading-[1.2] group-hover:text-[#9d302e]`}>{item.title}</strong>
                <small className={`${SANS} mt-[5px] block text-[9px] text-[#777069]`}>{item.readTime}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}