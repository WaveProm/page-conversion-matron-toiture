export type Canton = "VD" | "GE";

export type Work = {
  work:
    | "framing"
    | "covering"
    | "insulation"
    | "atticConversion"
    | "raising"
    | "transformation";
  deductibleCost: number;
  subsidy: number;
  plusValue: number;
};

const subsidyRates: Record<Canton, number> = { VD: 40, GE: 140 };
const subsidyMinimums: Record<Canton, number> = { VD: 3000, GE: 1000 };

const subsidyOn = (canton: Canton, surface: number, cost: number): number => {
  const amount = Math.min(subsidyRates[canton] * surface, cost / 2);
  return amount < subsidyMinimums[canton] ? 0 : amount;
};

export const roofFraming = ({ cost }: { cost: number }): Work => ({
  work: "framing",
  deductibleCost: cost,
  subsidy: 0,
  plusValue: 0,
});

export const roofCovering = ({ cost }: { cost: number }): Work => ({
  work: "covering",
  deductibleCost: cost,
  subsidy: 0,
  plusValue: 0,
});

export const roofInsulation = ({
  canton,
  cost,
  surface,
}: {
  canton: Canton;
  cost: number;
  surface: number;
}): Work => {
  const subsidy = subsidyOn(canton, surface, cost);
  return {
    work: "insulation",
    deductibleCost: cost - subsidy,
    subsidy,
    plusValue: 0,
  };
};

export const atticConversion = ({ cost }: { cost: number }): Work => ({
  work: "atticConversion",
  deductibleCost: 0,
  subsidy: 0,
  plusValue: cost,
});

export const roofRaising = ({ cost }: { cost: number }): Work => ({
  work: "raising",
  deductibleCost: 0,
  subsidy: 0,
  plusValue: cost,
});

export const roofTransformationWithVolume = ({
  cost,
  deductibleShare,
}: {
  cost: number;
  deductibleShare: number;
}): Work => {
  const deductibleCost = cost * deductibleShare;
  return {
    work: "transformation",
    deductibleCost,
    subsidy: 0,
    plusValue: cost - deductibleCost,
  };
};
