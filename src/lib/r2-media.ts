import { env } from "cloudflare:workers";

export async function getMedia(key: string | undefined): Promise<Response> {
  const object = key ? await env.MEDIA.get(key) : null;
  if (!object) return new Response("Not found", { status: 404 });

  return new Response(object.body, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
      ETag: object.httpEtag,
    },
  });
}
