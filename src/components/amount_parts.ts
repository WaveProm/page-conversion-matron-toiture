export const amountPartsOf = (
  formatted: string,
): { head: string; tail: string } => {
  const match = /^(.*\D)(\d{3})$/.exec(formatted);
  return match
    ? { head: match[1] ?? "", tail: match[2] ?? "" }
    : { head: formatted, tail: "" };
};
