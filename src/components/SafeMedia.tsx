"use client";

import React, { useState } from "react";
import { media } from "@/content/media";

type VideoProps = React.VideoHTMLAttributes<HTMLVideoElement> & {
  /** Rendered instead of the video if it fails to load. Defaults to the local branded image. */
  fallback?: React.ReactNode;
};

/** A <video> that swaps to a local fallback when the remote file can't be loaded. */
export const SafeVideo = React.forwardRef<HTMLVideoElement, VideoProps>(function SafeVideo(
  { fallback, className, ...props },
  ref,
) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return fallback === undefined ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={media.fallbackImage} alt="" className={className} />
    ) : (
      <>{fallback}</>
    );
  }
  return <video ref={ref} {...props} className={className} onError={() => setFailed(true)} />;
});

/** An <img> that swaps to the local branded image when the remote file can't be loaded. */
export function SafeImage({ src, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} src={failed ? media.fallbackImage : src} onError={() => setFailed(true)} />;
}
