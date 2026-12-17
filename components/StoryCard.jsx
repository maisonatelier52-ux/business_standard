import { ResponsiveImage } from "@/components/ResponsiveImage";
import { formatLabel } from "@/lib/editorial";
import Link from "next/link";
import { categoryLabel, categoryUrlSlug, formatDate } from "@/data/news";

const SERIF = "font-['Georgia','Times_New_Roman',serif]";

export function StoryCard({
  article,
  variant = "default",
  priority = false,
  displayCategory = article.category,
}) {
  const isOverlay = variant === "overlay";
  const isHomeHorizontal = variant === "homehorizontal";
  const isHorizontal = variant === "horizontal" || isHomeHorizontal;
  const isMini = variant === "mini";
  const isLead = variant === "lead";
  const isDefault = variant === "default";
  const isExplainer = article.newsType === "explainer";

  const imageAspect = isLead
    ? "aspect-[1.36]"
    : isHorizontal
    ? "aspect-[1.25]"
    : isMini
    ? "aspect-[1.35]"
    : isDefault
    ? "aspect-[0.90]"
    : "";

  const articleClass = [
    "group min-w-0",
    isHorizontal &&
      "grid grid-cols-[112px_1fr] max-[480px]:grid-cols-[96px_1fr] gap-[13px] pb-[13px] border-b border-[#ded8d1]",
    isOverlay && "relative min-h-[460px] overflow-hidden bg-[#101c27]",
  ]
    .filter(Boolean)
    .join(" ");

  const imageClass = [
    "block relative overflow-hidden bg-[#e8e2d9]",
    imageAspect,
    isOverlay && "absolute inset-0",
  ]
    .filter(Boolean)
    .join(" ");

  const copyClass = [
    "pt-[5px]",
    isHorizontal && "pt-[1px]",
    isOverlay &&
      "absolute z-[2] left-0 bottom-0 w-full p-[34px] text-white pt-[10px]",
  ]
    .filter(Boolean)
    .join(" ");

  const categoryClass = [
    "text-[#71151f] text-[10px] font-extrabold tracking-[.16em] uppercase font-['Arial','Helvetica',sans-serif]",
    isHorizontal && "text-[8px]",
    isOverlay && "text-[#e2b6bb]",
  ]
    .filter(Boolean)
    .join(" ");

  const titleSize = isHomeHorizontal
    ? "text-[12px]"
    : isHorizontal
    ? "text-[14px]"
    : isLead
    ? "text-[clamp(25px,2.2vw,34px)]"
    : isMini
    ? "text-[16px]"
    : isOverlay
    ? "text-[clamp(32px,3.6vw,50px)]"
    : "text-[15px]";

  const h3Class = [
    `mt-[5px] mb-[7px] font-bold leading-[1.12] ${SERIF}`,
    titleSize,
    "[&_a:hover]:text-[#71151f]",
    isHorizontal && "my-[4px] mb-[8px] leading-[1.2]",
    isOverlay && "max-w-[700px]",
  ]
    .filter(Boolean)
    .join(" ");

  const pClass = [
    `m-0 mb-[10px] text-[#6f6966] ${SERIF} text-[15px] leading-[1.55]`,
    isMini && "hidden",
    isOverlay && "text-[#eee] max-w-[680px]",
  ]
    .filter(Boolean)
    .join(" ");

  const metaClass = [
    "flex gap-[10px] text-[#918a86] text-[9px] uppercase tracking-[.04em] font-['Arial','Helvetica',sans-serif]",
    isHorizontal && "text-[7px]",
    isOverlay && "text-[#d3ceca]",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={articleClass}>
      <Link
        className={imageClass}
        href={`/${categoryUrlSlug(article.category)}/${article.slug}`}
        aria-label={article.title}
      >
        <ResponsiveImage
          className="w-full h-full object-cover transition-transform duration-[550ms] ease-in-out group-hover:scale-[1.035]"
          src={article.image}
          alt={article.imageAlt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          sizes={isHorizontal ? "(max-width: 480px) 96px, 112px" : isOverlay ? "(max-width: 780px) 100vw, 760px" : isLead ? "(max-width: 780px) 100vw, 420px" : "(max-width: 780px) 100vw, 320px"}
        />

        {isOverlay && (
          <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(5,8,12,.92))]" />
        )}

        <span className="absolute z-[1] top-[10px] left-[10px] bg-[#10263b]/90 text-[#fffaf0] px-[8px] py-[5px] text-[7px] font-bold uppercase tracking-[.14em]">
          Editorial illustration
        </span>
      </Link>

      <div className={copyClass}>
        <Link
          className={categoryClass}
          href={`/${categoryUrlSlug(displayCategory)}`}
        >
          {categoryLabel(displayCategory)}
        </Link>
        {article.region && (
          <span className={`${categoryClass} ml-[8px] font-bold opacity-70`}>· {article.region}</span>
        )}

        <h3 className={h3Class}>
          <Link
            href={`/${categoryUrlSlug(article.category)}/${article.slug}`}
          >
            {article.title}
          </Link>
        </h3>

        {(isLead || isDefault) && (
          <p className={pClass}>{article.summary}</p>
        )}

        <div className={metaClass}>
          <span>{formatDate(article.publishedAt)}</span>
          <span>{article.readTime}</span>
          <span className="font-bold text-[#7a1f2b]">
            {formatLabel(article)}
          </span>
        </div>
      </div>
    </article>
  );
}