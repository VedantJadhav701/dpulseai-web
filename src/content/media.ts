/**
 * All site videos and posters in one place.
 *
 * TEMPORARY: these are placeholder clips until DPULSE AI's own robot footage
 * (or AI-generated video) is ready. To swap a video, change the URL here only —
 * either a full https:// URL or a file placed in /public (e.g. "/videos/hero.mp4").
 */
const CDN = "https://prod-image-bucket.kgen.io/humyn-bd-web-cdn-assets/assets/home";

export const media = {
  /** Local image shown whenever a remote video or poster fails to load. */
  fallbackImage: "/media/fallback-env.svg",
  hero: {
    video: `${CDN}/video/hero-web.webm`,
    poster: `${CDN}/images/hero-web-frame.jpg`,
  },
  environments: {
    manufacturing: { video: `${CDN}/video/env-manufacturing.webm`, poster: `${CDN}/images/env-manufacturing-poster.jpg` },
    electronics: { video: `${CDN}/video/env-electronics.webm`, poster: `${CDN}/images/env-electronics-poster.jpg` },
    logistics: { video: `${CDN}/video/env-logistics.webm`, poster: `${CDN}/images/env-logistics-poster.jpg` },
    retail: { video: `${CDN}/video/env-retail.webm`, poster: `${CDN}/images/env-retail-poster.jpg` },
    hospitality: { video: `${CDN}/video/env-hospitality.webm`, poster: `${CDN}/images/env-hospitality-poster.jpg` },
    agriculture: { video: `${CDN}/video/env-agriculture.webm`, poster: `${CDN}/images/env-agriculture-poster.jpg` },
  },
} as const;
