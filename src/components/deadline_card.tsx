import type { ReactNode } from "react";
import styles from "./savings_calculator.module.css";

export const CheckmarkCircle = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 2040 2040"
    className="size-3.5 shrink-0 fill-current"
  >
    <path d="M1020 2040Q809 2040 624 1960Q439 1881 299 1740Q159 1600 80 1416Q0 1231 0 1020Q0 809 80 624Q159 439 299 299Q439 159 624 80Q809 0 1020 0Q1231 0 1416 80Q1601 159 1741 299Q1881 439 1960 624Q2040 809 2040 1020Q2040 1231 1960 1416Q1881 1600 1741 1740Q1601 1881 1416 1960Q1231 2040 1020 2040ZM908 1508Q934 1508 955 1496Q976 1484 992 1460L1462 719Q1471 704 1479 687Q1487 670 1487 653Q1487 618 1461 598Q1435 577 1403 577Q1359 577 1331 623L904 1309L701 1047Q682 1022 664 1013Q647 1004 625 1004Q591 1004 568 1028Q545 1053 545 1087Q545 1104 552 1120Q558 1137 569 1152L820 1460Q840 1486 861 1497Q882 1508 908 1508Z" />
  </svg>
);

const ExclamationTriangle = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 2096 1900"
    className="h-3.5 w-[0.96rem] shrink-0 fill-current"
  >
    <path d="M273 1900Q188 1900 127 1864Q66 1828 33 1766Q0 1705 0 1629Q0 1556 39 1489L815 137Q853 69 916 34Q979 0 1048 0Q1117 0 1180 34Q1242 69 1281 137L2057 1489Q2076 1522 2086 1558Q2096 1594 2096 1629Q2096 1705 2063 1766Q2030 1828 1969 1864Q1908 1900 1823 1900ZM1049 1231Q1127 1231 1128 1149L1143 605Q1144 566 1116 540Q1089 513 1048 513Q1006 513 980 539Q953 565 954 604L967 1149Q969 1231 1049 1231ZM1049 1566Q1094 1566 1128 1535Q1161 1504 1161 1459Q1161 1414 1128 1382Q1094 1351 1049 1351Q1003 1351 970 1383Q937 1415 937 1459Q937 1504 970 1535Q1004 1566 1049 1566Z" />
  </svg>
);

export const DeadlineCard = ({
  tone,
  title,
  children,
}: {
  tone: "gain" | "loss";
  title: string;
  children: ReactNode;
}) => (
  <article
    className={`${styles.card} @container flex min-w-0 flex-col p-4 ${tone === "gain" ? "text-(--calculator-gain) [--deadline-amount:var(--calculator-gain-bright)]" : "text-(--calculator-loss) [--deadline-amount:var(--calculator-loss-bright)]"}`}
  >
    <h2 className="flex items-center gap-2 text-[13px]">
      {tone === "gain" ? <CheckmarkCircle /> : <ExclamationTriangle />}
      {title}
    </h2>
    {children}
  </article>
);

export const DeadlineAmount = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <>
    <p className="mt-3 border-t border-(--calculator-line-low) pt-2.5 text-xs text-(--calculator-ink)">
      {label}
    </p>
    <p className="mt-1 text-[length:clamp(1.5rem,9cqw,2rem)] leading-none font-extralight tracking-tight text-(--deadline-amount) tabular-nums [overflow-wrap:anywhere]">
      {children}
    </p>
  </>
);
