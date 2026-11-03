import { useEffect, useState } from "react";
import { askVisitorCanton, defaultCanton } from "@/lib/savings/visitor_canton";
import type { Canton } from "@/lib/savings/works";

export const useVisitorCanton = () => {
  const [clickedCanton, setClickedCanton] = useState<Canton | null>(null);
  const [answeredCanton, setAnsweredCanton] = useState<Canton | null>(null);

  useEffect(() => {
    void askVisitorCanton().then(setAnsweredCanton);
  }, []);

  const canton: Canton = clickedCanton ?? answeredCanton ?? defaultCanton;
  return { canton, chooseCanton: setClickedCanton };
};
