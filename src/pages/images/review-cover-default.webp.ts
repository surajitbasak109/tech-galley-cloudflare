import type { APIRoute } from "astro";
import { getMedia } from "@/lib/r2-media";

export const prerender = false;
export const GET: APIRoute = () => getMedia("site-assets/review-cover-default.webp");
