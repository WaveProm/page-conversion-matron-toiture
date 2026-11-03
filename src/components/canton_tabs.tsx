"use client";

import type { ReactNode } from "react";
import { ChoiceButton } from "@/components/choice_button";
import { useVisitorCanton } from "@/components/use_visitor_canton";

export const CantonTabs = ({
  geneve,
  vaud,
}: {
  geneve: ReactNode;
  vaud: ReactNode;
}) => {
  const { canton, chooseCanton } = useVisitorCanton();

  return (
    <>
      <div className="grid grid-cols-2 gap-1.5">
        <ChoiceButton
          isSelected={canton === "GE"}
          onSelect={() => chooseCanton("GE")}
        >
          Genève
        </ChoiceButton>
        <ChoiceButton
          isSelected={canton === "VD"}
          onSelect={() => chooseCanton("VD")}
        >
          Vaud
        </ChoiceButton>
      </div>
      {canton === "GE" ? geneve : vaud}
    </>
  );
};
