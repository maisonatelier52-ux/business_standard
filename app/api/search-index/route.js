import { listingArticles as articles } from "../../../data/featured.js";

export const dynamic = "force-static";
export function GET() {
  return Response.json(articles.map(({ title, summary, category, slug, keywords }) => ({
    title, summary, category, slug,
    searchText: (Array.isArray(keywords) ? keywords : [keywords || ""]).join(" "),
  })), { headers: { "Cache-Control": "public, max-age=0, must-revalidate" } });
}
