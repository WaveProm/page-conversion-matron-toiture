const gestureEvents = ["pointerdown", "touchend", "keydown"] as const;
const retryBudget = 3;

const prepare = (video: HTMLVideoElement) => {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("webkit-playsinline", "");
  video.autoplay = true;
  video.loop = true;
};

const isRefusal = (error: unknown) =>
  error instanceof DOMException && error.name === "NotAllowedError";

const isInterruption = (error: unknown) =>
  error instanceof DOMException && error.name === "AbortError";

export const playUnattended = (video: HTMLVideoElement): (() => void) => {
  let gestureArmed = false;
  let retriesLeft = retryBudget;

  const onGesture = () => {
    disarmGesture();
    video.play().catch((error: unknown) => {
      if (!isRefusal(error) && !isInterruption(error)) console.error(error);
    });
  };

  const armGesture = () => {
    if (gestureArmed) return;
    gestureArmed = true;
    for (const name of gestureEvents) {
      document.addEventListener(name, onGesture, {
        capture: true,
        passive: true,
      });
    }
  };

  const disarmGesture = () => {
    if (!gestureArmed) return;
    gestureArmed = false;
    for (const name of gestureEvents) {
      document.removeEventListener(name, onGesture, { capture: true });
    }
  };

  const attempt = () => {
    if (document.visibilityState === "hidden") return;
    prepare(video);
    video.play().catch((error: unknown) => {
      if (isRefusal(error)) armGesture();
      else if (!isInterruption(error)) console.error(error);
    });
  };

  const onPlaying = () => {
    retriesLeft = retryBudget;
  };

  const onPause = () => {
    if (retriesLeft === 0) return;
    retriesLeft -= 1;
    attempt();
  };

  const onVisible = () => {
    if (document.visibilityState === "visible") attempt();
  };

  attempt();
  video.addEventListener("playing", onPlaying);
  video.addEventListener("pause", onPause);
  document.addEventListener("visibilitychange", onVisible);
  window.addEventListener("pageshow", attempt);

  return () => {
    disarmGesture();
    video.removeEventListener("playing", onPlaying);
    video.removeEventListener("pause", onPause);
    document.removeEventListener("visibilitychange", onVisible);
    window.removeEventListener("pageshow", attempt);
  };
};
