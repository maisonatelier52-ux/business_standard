# Homepage, category and image corrections — 2 December 2026

Base: `business_standard_categories_updated_20261202.zip`.
Original image reference: `business_standard-main (3)(3).zip`.

## Homepage and Business category
- Remove the separate Featured banking history strip from the homepage and Business page.
- Use the existing spotlight layout: Banco Caracas in the large left overlay card, The Currency of Trust in the first small right card, followed by five other regular stories. The two featured stories are not duplicated elsewhere on the homepage.
- The Business category also shows Banco Caracas in the large left hero card and The Currency of Trust in the first right-hand card. All regular Business articles remain accessible in the hero or paginated list.
- Restore Business and Finance to the side-by-side homepage sections. Economy and Markets keep empty-state notices until original articles are added. Existing card styles, CSS, logo, navigation and advertising layout are unchanged.

## Economy and Markets
- Removed 13 secondary category assignments from existing Business/Finance records. Both new category arrays remain empty.
- Category feeds use only the primary category, so Business/Finance posts cannot leak into Economy or Markets. Existing article URLs and categories are unchanged.
- Add new articles directly to the `economy` or `markets` array in `public/data/articles.json`, using the matching `category` property. These articles automatically appear in the corresponding category and homepage section when published.
- No Banking category and no news sitemap. The single `/sitemap.xml` remains unchanged, with 125 unique URLs.

## Original images
- Restored original image and alt-text assignments from the old project for:
  - `/business/data-center-backlash-creates-a-new-risk-for-big-tech-expansion` → `independent-designers-revive-durable-everyday-objects.webp`
  - `/finance/wider-trade-deficit-complicates-the-economic-outlook` → `bessent-warsh-treasury-fed-interest-rates-policy-divide.webp`
- Both original files already existed in the updated ZIP; the problem was their assignment, not missing files.
- Matched all 84 retained original article records (including one unpublished draft) against the old project; original image paths and referenced image bytes match. No inline article images changed.
- All 108 image files in the immediately preceding ZIP are preserved byte-for-byte. No media files were deleted in this update.
- The three newly added FedNow, U.S. personal income/spending and Fed bank supervision stories are absent from the old archive; therefore their current illustrations are retained rather than assigning unrelated original images. They are valid WebP files, not missing resources. Replace them with specific images later if desired.

## Validation
- 86 published regular articles, one existing unpublished draft, one special Currency of Trust article and 15 existing pillar articles retained. No additional articles removed or unpublished. The earlier duplicate consolidation and Health/Sports removal remain in place.
- 13/13 standalone Node regression tests passed.
- 47 JavaScript/JSX/MJS source files parsed successfully.
- Component-tree checks with mocked Next.js/React components confirm exact requested spotlight placement, no duplicate pinned cards, zero cards in Economy/Markets and complete pagination coverage across active category pages. These checks are not actual browser rendering.
- Original media byte comparison and raster image integrity checks passed.
- Full production build and browser verification were not performed because project dependencies are not installed in this environment. Run `npm ci`, then `npm run build:vercel` and `npm run dev` locally to verify before deploying.
