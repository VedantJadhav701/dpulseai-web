/**
 * All site videos and posters in one place. Files live in /public/videos.
 *
 * Current clips are royalty-free stock footage from Mixkit (Stock Video Free License,
 * commercial use, no attribution required), compressed for the web:
 *   - hero:   robot planting seedlings        (mixkit #47260)
 *   - reveal: industrial arm on a factory line (mixkit #47258)
 * To use your own footage, drop the file in /public/videos and change the path here.
 */
export const media = {
  /** Local image shown whenever a video or poster fails to load. */
  fallbackImage: "/media/fallback-env.svg",
  hero: {
    video: "/videos/hero-agri-robot.mp4",
    poster: "/videos/hero-agri-robot.jpg",
  },
  reveal: {
    video: "/videos/factory-arm.mp4",
    poster: "/videos/factory-arm.jpg",
  },
} as const;
