"use client";

import { useEffect, useRef } from "react";
import { playUnattended } from "@/components/video_autoplay";

export const BackgroundVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video === null) return;
    return playUnattended(video);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-neutral-950">
      <video
        ref={videoRef}
        src="/background.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
    </div>
  );
};
