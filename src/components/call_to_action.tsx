import type { ReactNode } from "react";

export const CallToAction = ({
  href,
  tone = "principal",
  children,
}: {
  href: `#${string}` | `tel:${string}`;
  tone?: "principal" | "paper";
  children: ReactNode;
}) => (
  <a
    href={href}
    className={`inline-block max-w-full border p-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current max-md:w-full ${tone === "paper" ? "border-white" : "border-white/50"}`}
  >
    <span
      className={`flex min-h-[2.9em] items-center justify-center px-[1.6em] py-[0.9em] text-center text-[17px] leading-[1.1] font-medium md:text-[20px] ${tone === "paper" ? "bg-white text-(--calculator-ink)" : "bg-(--calculator-ink) text-white"}`}
    >
      {children}
    </span>
  </a>
);

export const CallToActions = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap gap-2 max-md:justify-center md:gap-x-10 md:gap-y-3">
    {children}
  </div>
);

export const CallToActionDetails = ({ children }: { children: ReactNode }) => (
  <div className="mt-3 text-[13px] max-md:mx-auto max-md:w-fit">
    <ul className="inline-flex list-inside list-['❊_'] flex-wrap gap-x-1 text-left align-top max-md:justify-center">
      {children}
    </ul>
  </div>
);

export const CallToActionDetail = ({ children }: { children: ReactNode }) => (
  <li className="marker:text-white/80 first:list-none">
    <small className="text-[1em] text-white/80">{children}</small>
  </li>
);
