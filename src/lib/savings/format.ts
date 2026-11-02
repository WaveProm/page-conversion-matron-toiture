export const formatGrouped = (amount: number): string =>
  String(Math.abs(Math.round(amount))).replace(/\B(?=(\d{3})+(?!\d))/g, "'");

export const formatChf = (amount: number): string =>
  `CHF ${formatGrouped(amount)}`;
