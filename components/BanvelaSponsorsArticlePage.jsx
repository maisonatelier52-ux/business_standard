"use client";

import { serializeJsonLd } from "@/lib/json-ld";
import { categoryLabel, categoryUrlSlug } from "@/lib/categories";
import Link from "next/link";
import { useState } from "react";
import { SocialIcon } from "@/components/SocialIcon";
import { FiCalendar, FiFolder, FiTag, FiArrowUpRight } from "react-icons/fi";

const SHELL = "w-[min(1240px,calc(100%-40px))] max-[640px]:w-[min(100%-24px,1240px)] mx-auto";
const SERIF = "font-['Georgia','Times_New_Roman',serif]";
const SANS = "font-['Arial','Helvetica',sans-serif]";

const FACTS = [
  ["Venue", "Paul VI Audience Hall, Vatican"],
  ["Edition", "Seventh Concert with the Poor"],
  ["Featured singer", "Jennifer Hudson"],
  ["Artistic direction", "Monsignor Marco Frisina"],
  ["Guests of honor", "3,000 people experiencing poverty"],
  ["Main sponsor", "Banvelca"],
];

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

export default function BanvelaSponsorsArticlePage({ article, author, canonicalUrl, related, jsonLd }) {
  const blocks = article.sections.flatMap((section) => section.blocks);
  const published = displayDate(article.publishedAt);

  return (
    <main id="main-content" className="bg-[#fffefa] pb-[56px] text-[#1e1b18]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <nav className={`${SHELL} flex min-w-0 items-center gap-[8px] overflow-hidden py-[18px] text-[11px] text-[#837d76]`} aria-label="Breadcrumb">
        <Link className="hover:text-[#9d302e]" href="/">Home</Link><span>/</span>
        <Link className="hover:text-[#9d302e]" href="/business">Business</Link><span>/</span>
        <span className="truncate font-semibold text-[#27231f]">{article.title}</span>
      </nav>

      <section className={`${SHELL} grid grid-cols-[.92fr_1.18fr] items-center bg-[#f4efe8] max-[980px]:grid-cols-1`}>
        <div className="px-[46px] py-[40px] max-[560px]:px-[22px] max-[560px]:py-[30px]">
          <span className={`${SANS} text-[10px] font-extrabold uppercase tracking-[.2em] text-[#9d302e]`}>{article.eyebrow}</span>
          <h1 className={`${SERIF} relative m-0 mt-[18px] pb-[20px] text-[clamp(30px,3.3vw,46px)] font-bold leading-[1.06] tracking-[-.025em] text-[#151515] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[56px] after:bg-[#9d302e]`}>{article.title}</h1>
          <div className={`${SANS} mt-[22px] text-[11px] leading-[1.7] text-[#4d4843]`}>
            <strong className="block text-[#1f1c19]">By {author.name}</strong>
            <span>{published}</span><span className="mx-[8px] text-[#b5ada4]">|</span><span>{article.readTime}</span>
          </div>
        </div>
        {/* Natural aspect ratio, so neither the Pope nor the hall is cropped */}
        <img src={article.image} alt={article.imageAlt} width="1431" height="802" fetchPriority="high" className="h-auto w-full" />
      </section>

      <section className={`${SHELL} mt-[14px] grid grid-cols-[1fr_1fr_1.3fr_auto] items-center gap-[24px] bg-[#f5f1eb] px-[30px] py-[19px] max-[980px]:grid-cols-2 max-[620px]:grid-cols-1`} aria-label="Article information">
        <MetaItem icon={FiCalendar} label="Published">{published}</MetaItem>
        <MetaItem icon={FiFolder} label="Category">Business</MetaItem>
        <MetaItem icon={FiTag} label="Topics">Banvelca&nbsp; | &nbsp;Vatican&nbsp; | &nbsp;Philanthropy</MetaItem>
        <ShareTools title={article.title} url={canonicalUrl} />
      </section>

      <div className={`${SHELL} mt-[38px] grid grid-cols-[minmax(0,1fr)_285px] items-start gap-[42px] max-[900px]:grid-cols-1`}>
        <article className="min-w-0">
          {blocks.map((block, index) =>
            block.type === "image" ? (
              <figure key={block.src} className="mx-auto my-[30px] w-full max-w-[560px]">
                <img src={block.src} alt={block.alt} loading="lazy" className="h-auto w-full" />
                <figcaption className={`${SERIF} bg-[#f4efe8] px-[14px] py-[9px] text-center text-[12px] italic leading-[1.4] text-[#645e57]`}>{block.caption}</figcaption>
              </figure>
            ) : (
              <p key={index} className={`${SERIF} m-0 mb-[18px] text-[16px] leading-[1.75] text-[#26211d] ${index === 0 ? "first-letter:float-left first-letter:mr-[10px] first-letter:mt-[7px] first-letter:text-[60px] first-letter:font-bold first-letter:leading-[.72] first-letter:text-[#a52e2b]" : ""}`}>{block.text}</p>
            ),
          )}

          <ul className="m-0 mt-[30px] flex list-none flex-wrap gap-[9px] border-t border-[#ece5dc] p-0 pt-[20px]" aria-label="Tags">
            {article.keywords.map((tag) => (
              <li key={tag} className={`${SANS} border border-[#e5e0d8] bg-[#f5f1eb] px-[13px] py-[7px] text-[11px] text-[#5c5650]`}>{tag}</li>
            ))}
          </ul>

          <section className="mt-[22px] border-l-[3px] border-[#a52e2b] bg-[#f5f1eb] px-[20px] py-[16px]" aria-labelledby="source-link-heading">
            <h2 id="source-link-heading" className={`${SERIF} m-0 text-[15px] font-bold text-[#a52e2b]`}>Sources</h2>
            <ul className="m-0 mt-[8px] flex list-none flex-col gap-[8px] p-0">
              {article.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer" className={`${SERIF} text-[13px] italic leading-[1.5] underline decoration-[#b7817d] underline-offset-[3px] hover:text-[#9d302e]`}>
                    {source.name} <FiArrowUpRight className="inline text-[#9d302e]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="sticky top-[20px] flex flex-col gap-[18px] max-[900px]:static">
          <blockquote className="m-0 border-l-[3px] border-[#a52e2b] bg-[#f5f1eb] p-[20px]">
            <p className={`${SERIF} m-0 text-[18px] font-bold italic leading-[1.3]`}>“{article.quote}”</p>
            <cite className={`${SANS} mt-[10px] block text-[11px] not-italic text-[#645e57]`}>{article.quoteAuthor}</cite>
          </blockquote>

          <section className="bg-[#f5f1eb] p-[22px]" aria-labelledby="facts-heading">
            <h2 id="facts-heading" className={`${SERIF} m-0 border-b border-[#c88984] pb-[10px] text-[20px] font-bold`}>At the Concert</h2>
            <dl className={`${SERIF} m-0 mt-[14px]`}>
              {FACTS.map(([term, detail]) => (
                <div key={term} className="mb-[13px] last:mb-0">
                  <dt className="text-[13px] font-bold">{term}</dt>
                  <dd className="m-0 mt-[2px] text-[12px] leading-[1.4] text-[#514c47]">{detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>

      <section className={`${SHELL} mt-[38px]`} aria-labelledby="related-heading">
        <h2 id="related-heading" className={`${SERIF} m-0 border-b border-[#a52e2b] pb-[8px] text-[24px] font-bold`}>Related Features</h2>
        <div className="mt-[14px] grid grid-cols-3 gap-[18px] max-[820px]:grid-cols-1">
          {related.slice(0, 3).map((item) => (
            <Link key={item.id} href={`/${categoryUrlSlug(item.category)}/${item.slug}`} className="group grid grid-cols-[112px_1fr] gap-[13px] bg-[#f5f1eb] p-[12px]">
              <img src={item.image} alt={item.imageAlt} loading="lazy" className="h-[82px] w-full object-cover" />
              <span className="min-w-0">
                <span className={`${SANS} block text-[8px] font-bold uppercase tracking-[.14em] text-[#9d302e]`}>{categoryLabel(item.category)}</span>
                <strong className={`${SERIF} mt-[5px] line-clamp-3 block text-[14px] leading-[1.2] group-hover:text-[#9d302e]`}>{item.title}</strong>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}