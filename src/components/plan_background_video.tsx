"use client";

import { useEffect, useRef } from "react";
import { playUnattended } from "@/components/video_autoplay";

export const PlanBackgroundVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video === null) return;

    let stopPlaying = () => {};
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        video.src = "/loft-office.mp4";
        stopPlaying = playUnattended(video);
      },
      { rootMargin: "50% 0px" },
    );
    const watchSection = () => observer.observe(video);

    window.addEventListener("scroll", watchSection, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", watchSection);
      observer.disconnect();
      stopPlaying();
    };
  }, []);

  return (
    <video
      aria-hidden="true"
      ref={videoRef}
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
