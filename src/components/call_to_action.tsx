import type { ReactNode } from "react";
import styles from "./call_to_action.module.css";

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
    className={`flex min-h-14 min-w-0 items-center rounded-(--calculator-radius) border px-4 py-3.5 text-left text-[16px] leading-snug sm:min-h-11 sm:py-2.5 sm:text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) ${tone === "principal" ? "border-(--calculator-selected) bg-(--calculator-selected) text-(--calculator-on-selected)" : "border-(--calculator-line-low) bg-(--calculator-wash) tabular-nums"}`}
  >
    <span className="min-w-0">{children}</span>
    <span
      aria-hidden="true"
      className="ml-auto flex shrink-0 gap-0.5 pl-3.5 text-[20px] leading-none font-light sm:text-[18px]"
    >
      <span className={styles.chevron}>&rsaquo;</span>
      <span className={styles.chevron}>&rsaquo;</span>
      <span className={styles.chevron}>&rsaquo;</span>
    </span>
  </a>
);

export const CallToActions = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-(--calculator-gutter)">{children}</div>
);

export const CallToActionDetails = ({ children }: { children: ReactNode }) => (
  <ul className="mt-3 flex list-inside list-['❊_'] flex-wrap gap-x-1 text-[13px] text-(--calculator-muted)">
    {children}
  </ul>
);

export const CallToActionDetail = ({ children }: { children: ReactNode }) => (
  <li className="first:list-none">{children}</li>
);
