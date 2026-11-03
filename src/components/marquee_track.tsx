"use client";

import type { ReactNode } from "react";
import { useMarqueeCopies } from "@/components/use_marquee_copies";
import styles from "./marquee_track.module.css";

export const MarqueeTrack = ({ children }: { children: ReactNode }) => {
  const { trackRef, setRef, copies } = useMarqueeCopies();
  const copyNumbers = Array.from({ length: copies }, (_, index) => index);

  return (
    <div
      ref={trackRef}
      className={`${styles.track} flex w-max will-change-transform`}
    >
      {copyNumbers.map((copy) => (
        <div
          key={copy}
          ref={copy === 0 ? setRef : undefined}
          aria-hidden={true}
          inert={copy > 0}
          className="flex shrink-0 items-center gap-(--marquee-gap) pe-(--marquee-gap)"
        >
          {children}
        </div>
      ))}
    </div>
  );
};
