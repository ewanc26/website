import faviconSvg from "../../../../../static/favicon.svg?raw";
import type { RequestHandler } from "./$types";

/**
 * OpenGraph image endpoint.
 *
 * The previous implementation rendered a PNG with satori and
 * @resvg/resvg-wasm. Both compile WebAssembly from a buffer at runtime,
 * which Cloudflare Workers does not allow, so until that rendering moves
 * to precompiled wasm modules this serves the site mark for every page.
 * The title/type/slug query params are accepted and ignored so existing
 * og:image URLs keep working.
 */
export const GET: RequestHandler = () =>
  new Response(faviconSvg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=604800",
    },
  });
