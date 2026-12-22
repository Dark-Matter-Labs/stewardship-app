export const PLACEHOLDER_IMAGE = "/bg-placeholder.jpg";

/** Ask Sanity's image CDN for a small square instead of the original upload. */
export function squareThumbnail(url: string | null, size: number) {
  if (!url?.startsWith("https://cdn.sanity.io/")) return url;
  return `${url}?w=${size}&h=${size}&fit=crop&auto=format`;
}
