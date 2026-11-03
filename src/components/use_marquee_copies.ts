import { useEffect, useRef, useState } from "react";

const evenCopiesFilling = (containerWidth: number, setWidth: number) => {
  const minimum = Math.ceil((containerWidth * 2) / setWidth);
  return Math.max(2, minimum % 2 === 0 ? minimum : minimum + 1);
};

export const useMarqueeCopies = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const container = trackRef.current?.parentElement;
    const set = setRef.current;
    if (!container || !set) return;
    let frame: number | null = null;
    const countCopies = () => {
      if (set.scrollWidth === 0) return;
      setCopies(evenCopiesFilling(container.clientWidth, set.scrollWidth));
    };
    const scheduleCount = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = null;
        countCopies();
      });
    };
    countCopies();
    const observer = new ResizeObserver(scheduleCount);
    observer.observe(container);
    observer.observe(set);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return { trackRef, setRef, copies };
};
