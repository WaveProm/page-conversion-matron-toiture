let observer: IntersectionObserver | undefined;

const sharedObserver = () => {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.toggleAttribute("data-in-view", entry.isIntersecting);
    }
  });
  return observer;
};

export const markWhileInView = (element: Element): (() => void) => {
  const watcher = sharedObserver();
  watcher.observe(element);
  return () => watcher.unobserve(element);
};
