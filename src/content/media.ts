/**
 * All site videos and posters in one place.
 *
 * hero   — TEMPORARY: loaded from Humyn Labs' CDN (their footage, not ours). Replace with our own
 *          or licensed footage before launch. If it fails to load, the hero falls back to `agri`.
 * agri   — royalty-free Mixkit stock (robot planting seedlings, #47260), self-hosted in /public/videos
 * reveal — royalty-free Mixkit stock (industrial arm on a factory line, #47258), self-hosted
 *
 * To use your own footage, drop the file in /public/videos and change the path here.
 */
const HUMYN_CDN = "https://prod-image-bucket.kgen.io/humyn-bd-web-cdn-assets/assets/home";

export const media = {
  /** Local image shown whenever a video or poster fails to load. */
  fallbackImage: "/media/fallback-env.svg",
  hero: {
    video: `${HUMYN_CDN}/video/hero-web.webm`,
    poster: `${HUMYN_CDN}/images/hero-web-frame.jpg`,
  },
  agri: {
    video: "/videos/hero-agri-robot.mp4",
    poster: "/videos/hero-agri-robot.jpg",
  },
  reveal: {
    video: "/videos/factory-arm.mp4",
    poster: "/videos/factory-arm.jpg",
  },
  /** "Where our robots work" — illustrative royalty-free stock, self-hosted */
  domains: {
    agriculture: { video: "/videos/domain-agriculture.mp4", poster: "/videos/domain-agriculture.jpg" }, // Pexels #28867432
    greenhouse: { video: "/videos/hero-agri-robot.mp4", poster: "/videos/hero-agri-robot.jpg" }, // Mixkit #47260
    manufacturing: { video: "/videos/domain-manufacturing.mp4", poster: "/videos/domain-manufacturing.jpg" }, // Mixkit #47256
    logistics: { video: "/videos/domain-logistics.mp4", poster: "/videos/domain-logistics.jpg" }, // Mixkit #20770
  },
} as const;
