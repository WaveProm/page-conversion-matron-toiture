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
    <video
      aria-hidden="true"
      ref={videoRef}
      src="/wooden-cabin-room.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
      className="absolute inset-0 h-full w-full bg-neutral-950 object-cover"
    />
  );
};
