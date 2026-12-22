/**
 * Only follow callback URLs that stay on this site. The value comes from the
 * query string, so it could be "https://…", "//…" or "javascript:…".
 */
export function safeCallbackUrl(url: string | string[] | undefined) {
  if (typeof url !== "string" || !url.startsWith("/")) return "/";
  try {
    const base = "http://localhost";
    const parsed = new URL(url, base);
    return parsed.origin === base
      ? parsed.pathname + parsed.search + parsed.hash
      : "/";
  } catch {
    return "/";
  }
}
