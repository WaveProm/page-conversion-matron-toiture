import type { ReactNode } from "react";

export const ChoiceButton = ({
  isSelected,
  onSelect,
  children,
}: {
  isSelected: boolean;
  onSelect: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onSelect}
    className="min-h-10 min-w-0 cursor-pointer rounded-xl border border-(--calculator-line-low) bg-(--calculator-wash) px-2 text-[13px] tabular-nums hover:bg-(--calculator-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) aria-pressed:border-(--calculator-selected) aria-pressed:bg-(--calculator-selected) aria-pressed:text-(--calculator-on-selected)"
  >
    {children}
  </button>
);
