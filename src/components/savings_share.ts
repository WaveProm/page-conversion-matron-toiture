export const displayedPercentOf = (
  part: number,
  whole: number,
): string | null => {
  const tenths = Math.floor((part * 1000) / whole);
  return Number.isFinite(tenths) && tenths > 0
    ? (tenths / 10).toFixed(1).replace(".", ",")
    : null;
};
