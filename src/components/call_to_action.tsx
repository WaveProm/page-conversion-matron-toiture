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
    className={`${styles.button} flex min-h-11 min-w-0 items-center rounded-[calc(var(--calculator-radius)_-_var(--calculator-gutter))] border px-4 py-2.5 text-left text-[15px] leading-snug font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) ${tone === "principal" ? "border-(--calculator-selected) text-(--calculator-on-selected) [--button-face:var(--calculator-selected)] hover:[--button-face:color-mix(in_oklab,var(--calculator-selected)_85%,transparent)]" : "border-(--calculator-line-low) tabular-nums [--button-face:var(--calculator-wash)] hover:[--button-face:var(--calculator-hover)]"}`}
  >
    <span className="min-w-0">{children}</span>
    <span
      aria-hidden="true"
      className="ml-auto flex shrink-0 gap-0.5 pl-3.5 text-[18px] leading-none font-light"
    >
      <span className={styles.chevron}>&rsaquo;</span>
      <span className={styles.chevron}>&rsaquo;</span>
      <span className={styles.chevron}>&rsaquo;</span>
    </span>
  </a>
);

export const CallToActions = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-(--calculator-gutter)">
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
