import { ResponsiveImage } from "@/components/ResponsiveImage";
import Link from "next/link";
import { Pagination } from "@/components/Pagination";
import { categoryLabel, categoryUrlSlug, timeAgo } from "@/data/news";

const SERIF = "font-['Georgia','Times_New_Roman',serif]";
const SANS = "font-['Arial','Helvetica',sans-serif]";
const CATEGORY_LABEL = `inline-block font-extrabold text-[11px] ${SANS} tracking-[.1em] uppercase text-[#7a1f2b]`;
const PAGE_SIZE = 6;

export function AuthorArticles({ authorName, stories, page, basePath }) {
  const totalPages = Math.max(1, Math.ceil(stories.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const visible = stories.slice(start, start + PAGE_SIZE);

  if (stories.length === 0) {
    return <p className={`m-0 text-[#6b6b6b] text-[14.5px] ${SANS}`}>No published posts yet.</p>;
  }

  return (
    <div>
      <div className="grid grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 gap-[30px]">
        {visible.map((article) => (
          <Link key={article.id} href={`/${categoryUrlSlug(article.category)}/${article.slug}`} className="flex flex-col group">
            <span className="block w-full aspect-[16/10] overflow-hidden mb-[12px] [&>img]:w-full [&>img]:h-full [&>img]:object-cover [&>img]:transition-transform [&>img]:duration-500 [&>img]:ease-in-out group-hover:[&>img]:scale-[1.04]">
              <ResponsiveImage src={article.image} sizes="(max-width: 600px) calc(100vw - 24px), (max-width: 900px) 48vw, 400px" alt={article.imageAlt} loading="lazy" decoding="async" />
            </span>
            <span className={CATEGORY_LABEL}>{categoryLabel(article.category)}</span>
            <h3 className={`mt-[8px] mb-[6px] font-bold ${SERIF} text-[20px] leading-[1.2] text-[#1a1a1a] group-hover:text-[#7a1f2b]`}>{article.title}</h3>
            <p className={`m-0 mb-[10px] text-[#6b6b6b] text-[14px] leading-[1.5] ${SANS} line-clamp-2`}>{article.summary}</p>
            <small className="text-[#8b8580] text-[12px]">Edited by {authorName} · {timeAgo(article.publishedAt)} · {article.readTime}</small>
          </Link>
        ))}
      </div>

      <Pagination basePath={basePath} currentPage={page} totalPages={totalPages} />
    </div>
  );
}