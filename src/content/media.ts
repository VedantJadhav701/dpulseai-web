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
} as const;
