import {
  AXIS_Y,
  CURVE_VIEW_BOX,
  priceLine,
} from "@/lib/house_prices/curve_geometry";

const geneve = priceLine("geneve_chf_m2");
const vaud = priceLine("vaud_chf_m2");

export const PriceCurve = () => (
  <svg
    aria-hidden="true"
    className="block h-64 w-full overflow-visible fill-current text-[17px] font-medium tracking-tight sm:h-72 sm:text-xl lg:h-80"
  >
    <line
      x1="0"
      x2="100%"
      y1={AXIS_Y}
      y2={AXIS_Y}
      className="stroke-white/25"
    />
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      viewBox={CURVE_VIEW_BOX}
      preserveAspectRatio="none"
      overflow="visible"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fill-none stroke-2"
    >
      <polyline
        points={vaud.points}
        vectorEffect="non-scaling-stroke"
        className="stroke-[#d95926]"
      />
      <polyline
        points={geneve.points}
        vectorEffect="non-scaling-stroke"
        className="stroke-[#3987e5]"
      />
    </svg>
    <g className="stroke-neutral-900 stroke-2">
      <circle cx="100%" cy={vaud.endY} r="5" className="fill-[#d95926]" />
      <circle cx="100%" cy={geneve.endY} r="5" className="fill-[#3987e5]" />
    </g>
    <text x="100%" y={geneve.endY} dy="-0.85em" textAnchor="end">
      Genève
    </text>
    <text x="100%" y={vaud.endY} dy="1.6em" textAnchor="end">
      Vaud
    </text>
    <text x="0" y="100%">
      2001
    </text>
    <text x="100%" y="100%" textAnchor="end">
      2026
    </text>
  </svg>
);
