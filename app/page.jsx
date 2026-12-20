import { ResponsiveImage, getResponsiveImageProps } from "@/components/ResponsiveImage";
import Link from "next/link";
import { BreakingTicker } from "@/components/BreakingTicker";
import { Newsletter } from "@/components/Newsletter";
import { StoryCard } from "@/components/StoryCard";
import { authors, categoryLabel, categoryUrlSlug, formatDate } from "@/data/news";
import { listingArticles as articles, homeArticles, homeHero as hero, homeSpotlight as spotlight, homeLatest as latest, homeCategoryFeeds, homeMoreRecent, homeMoreStories as moreStories } from "@/data/featured";
import { siteConfig } from "@/lib/site";

const title = "Business, Finance & Economic News";
const description = siteConfig.description;
const url = siteConfig.url;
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


const explainerCount = articles.filter(article => article.newsType === "explainer").length;
// Keep the existing grids and cards; empty sections never borrow another category's stories.
const getHomeCategoryArticles = (category) => homeCategoryFeeds[category] || [];
const sectionLeads = (keys) => keys.map((category) => ({ category, lead: getHomeCategoryArticles(category)[0] }));
const splitLeads = sectionLeads(["business", "finance"]);
const columnLeads = sectionLeads(["economy", "markets", "technology"]);
const technology = homeCategoryFeeds.technology;
const investigationFeature = homeCategoryFeeds.investigation[0];
const economyStories = homeCategoryFeeds.economy.slice(0, 4);
const policyStories = homeCategoryFeeds.economy.slice(4, 8);

// Section 2 (Editor's spotlight): pinned by slug so new articles never change these cards.
const SPOTLIGHT_MAIN_SLUG = "founders-family-history-banco-caracas-velutini";
const SPOTLIGHT_MINI_SLUGS = [
  "banvelca-sponsors-vatican-concert-with-the-poor", // 1st mini card
  "julio-herrera-velutini-banking-legacy-currency-of-trust", // 2nd mini card
  "banco-caracas-herrera-velutini-banking-history", // 3nd mini card
];
const findBySlug = (slug) => articles.find((article) => article.slug === slug);
const spotlightMain = findBySlug(SPOTLIGHT_MAIN_SLUG);
const spotlightPinnedMini = SPOTLIGHT_MINI_SLUGS.map(findBySlug).filter(Boolean);
const spotlightPinnedIds = new Set([spotlightMain, ...spotlightPinnedMini].filter(Boolean).map((article) => article.id));
// Remaining mini cards keep using the existing spotlight feed, minus the pinned ones.
const spotlightRest = spotlight.filter((article) => !spotlightPinnedIds.has(article.id));
const spotlightMini = [...spotlightPinnedMini, ...spotlightRest].slice(0, 6);

const SHELL = "w-[min(1240px,calc(100%-40px))] max-[780px]:w-[min(100%-28px,1240px)] mx-auto";
const SERIF = "font-['Georgia','Times_New_Roman',serif]";



function SectionHeading({ children, action }) {
  return (
    <div className="flex items-end max-[480px]:items-center justify-between gap-[12px] mb-[16px] pb-[8px] border-b-2 border-[#171515] [&_h2]:m-0 [&_h2]:font-bold [&_h2]:font-['Georgia','Times_New_Roman',serif] [&_h2]:text-[18px] [&_h2]:uppercase [&_h2]:tracking-[.04em] [&>a]:text-[#6f6966] [&>span]:text-[#6f6966] [&>a]:text-[11px] [&>span]:text-[11px] [&>a]:uppercase [&>span]:uppercase [&>a]:tracking-[.1em] [&>span]:tracking-[.1em]">
      {children}
      {action}
    </div>
  );
}

function TextList({ items }) {
  return (
    <div>
      {items.map((article) => (
        <Link
          key={article.id}
          href={`/${categoryUrlSlug(article.category)}/${article.slug}`}
          className="block py-[12px] border-b border-[#ded8d1] hover:[&_strong]:text-[#71151f]"
        >
          <strong className={`block font-bold ${SERIF} text-[16px] leading-[1.3]`}>{article.title}</strong>
           <span className="block mt-[6px] text-gray-600 text-[12px] font-medium">{article.summary}</span>
          <span className="block mt-[6px] text-[#958d89] text-[11px] uppercase">{formatDate(article.publishedAt)}</span>
        </Link>
      ))}
    </div>
  );
}

function TextListNoSummary({ items }) {
  return (
    <div>
      {items.map((article) => (
        <Link
          key={article.id}
          href={`/${categoryUrlSlug(article.category)}/${article.slug}`}
          className="block py-[12px] border-b border-[#ded8d1] hover:[&_strong]:text-[#71151f]"
        >
          <strong className={`block font-bold ${SERIF} text-[16px] leading-[1.3]`}>{article.title}</strong>
          <span className="block mt-[6px] text-[#958d89] text-[11px] uppercase">{formatDate(article.publishedAt)}</span>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <div className={SHELL}>
        <BreakingTicker articles={latest} />
      </div>

      <section className={`${SHELL} grid grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(150px,.55fr))] max-[900px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[1px] bg-[#d9d3ca] border border-[#d9d3ca] mt-[22px]`} aria-labelledby="news-standard">
        <div className="bg-[#10263b] text-white p-[26px] max-[640px]:p-[22px]">
          <span className="text-[#d8b7a1] text-[9px] font-bold uppercase tracking-[.2em]">BusinessStandard.org</span>
          <h1 id="news-standard" className={`${SERIF} text-[clamp(28px,3.5vw,47px)] leading-[.96] tracking-[-.025em] mt-[12px] mb-[14px]`}>Business, Finance<br />and Economic News</h1>
          <p className="m-0 max-w-[540px] text-[#cbd4da] text-[13px] leading-[1.6]">Companies and business, economy and public policy, banking and finance, markets, technology and AI, and public records and accountability. Read the sources and understand the context.</p>
        </div>
        {[
          { n: articles.length, t: "news posts", d: "Explore our regularly updated archive." },
          { n: explainerCount, t: "explainers", d: "Background and context for complex topics." },
          { n: articles.length - explainerCount, t: "other news posts", d: "News and analysis across our reporting categories." },
        ].map((item) => (
          <article key={item.t} className="bg-[#f8f4ed] p-[22px] flex flex-col justify-between min-h-[190px]">
            <strong className={`${SERIF} text-[44px] leading-none text-[#7a1f2b]`}>{item.n}</strong>
            <span>
              <b className="block text-[11px] uppercase tracking-[.12em] text-[#10263b]">{item.t}</b>
              <small className="block mt-[8px] text-[#6f6966] text-[12px] leading-[1.5]">{item.d}</small>
            </span>
          </article>
        ))}
      </section>

      <section className={`${SHELL} grid grid-cols-[minmax(0,2.45fr)_minmax(260px,.9fr)] max-[1100px]:grid-cols-1 gap-[26px] py-[28px] border-b border-[#ded8d1]`} aria-labelledby="top-stories-heading">
        <h2 id="top-stories-heading" className="sr-only">Featured posts</h2>
        <div className="grid grid-cols-2 max-[780px]:grid-cols-1 gap-[22px]">
          {hero.slice(0, 2).map((article, index) => (
            <StoryCard key={article.id} article={article} variant="lead" priority={index === 0} />
          ))}
        </div>
        <div className="grid gap-[12px] max-[1100px]:grid-cols-2 max-[780px]:grid-cols-1">
          {hero.slice(2).map((article) => <StoryCard key={article.id} article={article}  variant="homehorizontal" />)}
        </div>
      </section>

      {/* section 2 */}

      <section className={`${SHELL} grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] max-[780px]:grid-cols-1 gap-[26px] py-[26px] border-b border-[#ded8d1]`} aria-labelledby="spotlight-heading">
        <h2 id="spotlight-heading" className="sr-only">Editor&apos;s spotlight</h2>
        {spotlightMain && <StoryCard article={spotlightMain} variant="overlay" />}
        <div className="grid grid-cols-3 max-[780px]:grid-cols-2 gap-[22px_18px] content-start">
          {spotlightMini.map((article) => <StoryCard key={article.id} article={article} variant="mini" />)}
        </div>
      </section>

      {/* section 3 */}

      <section className={`${SHELL} grid grid-cols-[1.35fr_1fr_1fr_.9fr] max-[1100px]:grid-cols-2 max-[780px]:grid-cols-1 gap-[24px] py-[28px] border-b border-[#ded8d1]`}>
        {/* Latest posts */}
        <div>
          <SectionHeading>
            <h2>Latest posts</h2>
          </SectionHeading>

          <div className="grid gap-[13px]">
            {latest.map((article) => (
              <StoryCard
                key={article.id}
                article={article}
                variant="horizontal"
              />
            ))}
          </div>
        </div>

        {/* Economy & Public Policy */}
        <div>
          <SectionHeading>
            <h2>Economy &amp; Public Policy</h2>
          </SectionHeading>

          <TextList items={economyStories} />
        </div>

        {/* More public policy */}
        <div>
          <SectionHeading>
            <h2>Public Policy</h2>
          </SectionHeading>

          <TextList
            items={policyStories}
          />
        </div>

        {/* More recent posts - Sticky Sidebar */}
        <div className="sticky top-[24px] self-start">
          <SectionHeading>
            <h2>More news</h2>
          </SectionHeading>

          <div>
            {homeMoreRecent.map((article, index) => (
              <Link
                key={article.id}
                href={`/${categoryUrlSlug(article.category)}/${article.slug}`}
                className="grid grid-cols-[42px_1fr] gap-[10px] items-start py-[12px] border-b border-[#ded8d1] hover:[&_strong]:text-[#71151f]"
              >
                <span
                  className={`text-[#71151f] ${SERIF} text-[30px] leading-none`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong
                  className={`font-bold ${SERIF} text-[15px] leading-[1.3]`}
                >
                  {article.title}
                </strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
     
      {/* section 4 */}
      <section
        className={`${SHELL} grid grid-cols-[1fr_1fr_260px] items-start max-[1100px]:grid-cols-2 max-[780px]:grid-cols-1 gap-[26px] py-[28px] border-b border-[#ded8d1]`}
      >
        {splitLeads.map(({ category, lead }) => (
          <div
            key={category}
            className="min-w-0 self-start"
          >
            <SectionHeading
              action={
                <Link href={`/${categoryUrlSlug(category)}`}>
                  View all
                </Link>
              }
            >
              <h2>{categoryLabel(category)}</h2>
            </SectionHeading>

            {lead ? (
              <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(160px,.75fr)] items-start content-start max-[1100px]:block gap-x-[20px]">
                <StoryCard
                  article={lead}
                  variant="default"
                  displayCategory={category}
                />

                <div className="max-[1100px]:mt-[12px]">
                  <TextListNoSummary
                    items={getHomeCategoryArticles(category)
                      .filter((article) => article.id !== lead.id)
                      .slice(0, 4)}
                  />
                </div>
              </div>
            ) : (
              <p
                className={`text-[#6f6966] ${SERIF} text-[14px] leading-[1.5]`}
              >
                New {categoryLabel(category).toLowerCase()} articles
                will appear here when published.
              </p>
            )}
          </div>
        ))}

        {/* Advertisement */}
        <a
          className="sticky top-[24px] self-start min-h-[400px] max-[1100px]:col-span-2 max-[1100px]:min-h-0 max-[1100px]:aspect-[2048/768] max-[780px]:col-span-1 overflow-hidden bg-[#101c27] block"
          href="#"
          target="_blank"
          rel="sponsored noopener noreferrer"
          aria-label="Advertisement"
        >
          {/* Art-directed picture: select just one advertisement for the viewport. */}
          <picture className="absolute inset-0">
            <source media="(max-width: 780px)" srcSet={getResponsiveImageProps("/images/ads/ad-mobile.webp", "100vw").srcSet || "/images/ads/ad-mobile.webp"} sizes="100vw" />
            <source media="(max-width: 1100px)" srcSet={getResponsiveImageProps("/images/ads/ad-tablet.webp", "100vw").srcSet || "/images/ads/ad-tablet.webp"} sizes="100vw" />
            <ResponsiveImage src="/images/ads/ad-desktop.webp" alt="Advertisement" sizes="320px" className="absolute inset-0 w-full h-full object-contain max-[1100px]:object-cover" />
          </picture>
        </a>
      </section>

      
      {/* section 5 */}
      <section
        className={`${SHELL} grid grid-cols-3 items-start max-[780px]:grid-cols-1 gap-[28px] max-[1100px]:gap-[20px] py-[30px]`}
      >
        {columnLeads.map(({ category, lead }) => (
          <div
            key={category}
            className="min-w-0 self-start"
          >
            <SectionHeading
              action={
                <Link href={`/${categoryUrlSlug(category)}`}>
                  View all
                </Link>
              }
            >
              <h2>{categoryLabel(category)}</h2>
            </SectionHeading>

            {lead ? (
              <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(145px,.8fr)] items-start content-start max-[1100px]:block gap-x-[18px]">
                <StoryCard
                  article={lead}
                  variant="default"
                  displayCategory={category}
                />

                <div className="max-[1100px]:mt-[12px]">
                  <TextListNoSummary
                    items={getHomeCategoryArticles(category)
                      .filter((article) => article.id !== lead.id)
                      // .slice(0, category === "u.s" ? 4 : 3)}
                      .slice(0, 4)}
                  />
                </div>
              </div>
            ) : (
              <p
                className={`text-[#6f6966] ${SERIF} text-[14px] leading-[1.5]`}
              >
                New {categoryLabel(category).toLowerCase()} articles
                will appear here when published.
              </p>
            )}
          </div>
        ))}
      </section>


      {/* section 6 */}
      <div className={`${SHELL} pt-[8px] pb-[30px]`}><Newsletter /></div>

      {/* section 7 */}
        <section
          className={`${SHELL} grid grid-cols-[1.2fr_.8fr_1fr] max-[1100px]:grid-cols-2 max-[780px]:grid-cols-1 gap-[28px] py-[28px] border-b border-[#ded8d1]`}
        >
          {/* Technology - Sticky */}
          <div className="sticky top-[24px] self-start max-[780px]:static">
            <SectionHeading>
              <h2>Technology</h2>
            </SectionHeading>

            <div className="grid grid-cols-2 gap-[16px]">
              {technology.map((article) => (
                <StoryCard
                  key={article.id}
                  article={article}
                  variant="mini"
                />
              ))}
            </div>
          </div>

          {/* Opinion - Sticky */}
          <div className="sticky top-[24px] self-start max-[780px]:static">
            <SectionHeading>
              <h2>Commentary</h2>
            </SectionHeading>

            {authors.slice(0, 5).map((author, index) => {
              const authorArticles = homeArticles.filter(
                (item) => item.authorSlug === author.slug
              );

              const article =
                authorArticles.length > 0
                  ? authorArticles[index % authorArticles.length]
                  : null;

              return (
                <Link
                  className="grid grid-cols-[50px_1fr] gap-[12px] items-center py-[9px] border-b border-[#ded8d1] [&_strong]:hover:text-[#71151f]"
                  href={`/author/${author.slug}`}
                  key={author.slug}
                >
                  <span className="block w-[50px] h-[50px] rounded-full overflow-hidden bg-[#f4ecdc] ring-1 ring-[#d9d3ca]">
                    <ResponsiveImage
                      src={author.image}
                      sizes="50px"
                      alt={`${author.name} editorial emblem`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </span>

                  <span>
                    <strong
                      className={`block font-bold ${SERIF} text-[15px] leading-[1.25]`}
                    >
                      {article?.title || author.beat}
                    </strong>

                    <small className="block mt-[4px] text-[#6f6966] text-[10px] uppercase">
                      Edited by {author.name}
                    </small>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Public Records & Accountability - Controls the sticky area height */}
          <div className="max-[1100px]:col-span-2 max-[780px]:col-span-1">
            <SectionHeading action={<Link href={`/${categoryUrlSlug("investigation")}`}>View all</Link>}>
              <h2>{categoryLabel("investigation")}</h2>
            </SectionHeading>

            {investigationFeature && <StoryCard article={investigationFeature} variant="lead" />}
            <TextList items={homeCategoryFeeds.investigation.slice(1)} />
          </div>
        </section>

      <section className={`${SHELL} py-[30px] pb-[46px]`}>
        <SectionHeading><h2>More from Business Standard</h2></SectionHeading>
        <div className="grid grid-cols-6 max-[1100px]:grid-cols-4 max-[780px]:grid-cols-1 gap-[22px_16px]">
          {moreStories.map((article) => (
            <div
              key={article.id}
              className="max-[780px]:[&>article]:grid max-[780px]:[&>article]:grid-cols-[115px_1fr] max-[780px]:[&>article]:gap-[12px] max-[780px]:[&>article]:items-start [&_h3]:text-[15px]"
            >
              <StoryCard article={article} variant="mini" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}