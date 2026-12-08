import type { APIRoute } from "astro";
import { getMedia } from "@/lib/r2-media";

export const prerender = false;

const siteAssets = new Set([
  "comment-icon-outline",
  "favicon",
  "rounded-triangle-icon-down",
  "rounded-triangle-icon-right",
  "tech-galley-logo-RGB-default",
  "techgalley-chevron-down",
  "techgalley-chevron-right",
  "techgalley-comment",
]);

export const GET: APIRoute = ({ params }) =>
  getMedia(params.asset && siteAssets.has(params.asset) ? `site-assets/${params.asset}.svg` : undefined);
