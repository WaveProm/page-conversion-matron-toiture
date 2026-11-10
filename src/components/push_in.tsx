"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { markWhileInView } from "@/components/in_view";
import styles from "./push_in.module.css";

export const PushIn = ({ children }: { children: ReactNode }) => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (layer === null) return;
    return markWhileInView(layer);
  }, []);

  return (
    <div ref={layerRef} className={`${styles.layer} absolute inset-0`}>
      {children}
    </div>
  );
};
