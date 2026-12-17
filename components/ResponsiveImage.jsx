import manifest from "@/data/responsiveImages.json";

// Native responsive images select the right static candidate without a runtime
// image service or client component. The original remains the fallback and the
// highest-resolution candidate. This also works with static/Cloudflare hosting.
export function getResponsiveImageProps(src, sizes) {
  const record = manifest[src];
  if (!record) return { src };
  const originalUrl = encodeURI(src);
  const srcSet = record.candidates.length
    ? [...record.candidates, [record.width, originalUrl]].map(([width, url]) => `${url} ${width}w`).join(", ")
    : undefined;
  return { src, srcSet, sizes: srcSet ? sizes : undefined, width: record.width, height: record.height };
}

export function ResponsiveImage({ src, alt, sizes = "100vw", loading, fetchPriority, decoding = "async", width, height, ...rest }) {
  const props = getResponsiveImageProps(src, sizes);
  // Just this helper intentionally uses a native img: static srcset/sizes and
  // intrinsic dimensions provide responsive delivery without an optimizer API.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} {...props} width={width ?? props.width} height={height ?? props.height} alt={alt ?? ""} loading={loading ?? (fetchPriority === "high" ? "eager" : "lazy")} fetchPriority={fetchPriority} decoding={decoding} />;
}
