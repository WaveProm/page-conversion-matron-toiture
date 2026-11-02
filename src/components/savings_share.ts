export const displayedPercentOf = (part: number, whole: number): string => {
  const tenths = Math.floor((part * 1000) / whole);
  return (tenths / 10).toFixed(1).replace(".", ",");
};
