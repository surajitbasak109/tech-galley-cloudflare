const SITE_HOST = "tech-galley.surajitbasak.dev";

/** Add TechGalley's source tag to outbound web links without changing other parameters. */
export function withTechGalleySource(href) {
  if (typeof href !== "string" || !/^https?:\/\//i.test(href)) return href;

  const url = new URL(href);
  if (url.hostname === SITE_HOST) return href;
  url.searchParams.set("utm_source", "tech-galley");
  return url.href;
}

/** Rewrite rendered anchor URLs; leave images, metadata, and non-web links alone. */
export function tagExternalAnchors(html) {
  return html.replace(/<a\b[^>]*>/gi, (anchor) =>
    anchor.replace(/\bhref=(['"])(.*?)\1/i, (attribute, quote, href) =>
      `href=${quote}${withTechGalleySource(href.replaceAll("&amp;", "&")).replaceAll("&", "&amp;")}${quote}`,
    ),
  );
}
