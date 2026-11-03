import type { Canton } from "./works.ts";

export const defaultCanton: Canton = "VD";

export const askVisitorCanton = async (): Promise<Canton | null> => {
  try {
    const response = await fetch("/api/canton");
    const answer = await response.text();
    return answer === "VD" || answer === "GE" ? answer : null;
  } catch {
    return null;
  }
};
