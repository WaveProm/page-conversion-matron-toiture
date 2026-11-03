import type { ReactNode } from "react";

export const CallToAction = ({
  href,
  tone = "principal",
  children,
}: {
  href: `#${string}` | `tel:${string}`;
  tone?: "principal" | "secondary";
  children: ReactNode;
}) => (
  <a
    href={href}
    className={`flex min-h-11 min-w-0 items-center justify-center rounded-[calc(var(--calculator-radius)_-_var(--calculator-gutter))] border px-4 py-2.5 text-center text-[15px] leading-snug font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) ${tone === "principal" ? "border-(--calculator-selected) bg-(--calculator-selected) text-(--calculator-on-selected) hover:bg-(--calculator-selected)/85" : "border-(--calculator-line-low) bg-(--calculator-wash) tabular-nums hover:bg-(--calculator-hover)"}`}
  >
    {children}
  </a>
);

export const CallToActions = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-(--calculator-gutter) sm:grid-cols-[minmax(0,1fr)_auto]">
    {children}
  </div>
);

export const CallToActionDetails = ({ children }: { children: ReactNode }) => (
  <ul className="mt-3 flex list-inside list-['❊_'] flex-wrap gap-x-1 text-[13px] text-(--calculator-muted)">
    {children}
  </ul>
);

export const CallToActionDetail = ({ children }: { children: ReactNode }) => (
  <li className="first:list-none">{children}</li>
);
