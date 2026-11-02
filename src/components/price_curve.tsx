import {
  CURVE_VIEW_BOX,
  priceLine,
  priceTicks,
  yearTicks,
} from "@/lib/house_prices/curve_geometry";
import { formatChf } from "@/lib/savings/format";

const geneve = priceLine("geneve_chf_m2");
const vaud = priceLine("vaud_chf_m2");

export const PriceCurve = () => (
  <div className="mt-6 pr-18 pb-6 sm:mt-8">
    <svg
      aria-hidden="true"
      className="block h-44 w-full overflow-visible fill-(--calculator-muted) text-xs font-light tracking-tight"
    >
      <g strokeDasharray="6 5" className="stroke-(--calculator-line)">
        {priceTicks.map(({ price, y }) => (
          <line key={price} x1="0" x2="100%" y1={y} y2={y} />
        ))}
      </g>
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox={CURVE_VIEW_BOX}
        preserveAspectRatio="none"
        overflow="visible"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-[1.5px]"
      >
        <polyline
          points={vaud.points}
          vectorEffect="non-scaling-stroke"
          className="stroke-[#16a74e]"
        />
        <polyline
          points={geneve.points}
          vectorEffect="non-scaling-stroke"
          className="stroke-[#ffd100]"
        />
      </svg>
      {priceTicks.map(({ price, y }) => (
        <text key={price} x="100%" y={y} dx="10" dy="0.35em">
          {formatChf(price)}
        </text>
      ))}
      {yearTicks.map(({ year, x, anchor }) => (
        <text key={year} x={x} y="100%" dy="1.6em" textAnchor={anchor}>
          {year}
        </text>
      ))}
      <text
        x="100%"
        y={geneve.endY}
        dy="-0.25em"
        textAnchor="end"
        className="fill-[#ffd100] font-normal"
      >
        Genève
      </text>
      <text
        x="100%"
        y={vaud.endY}
        dy="1.65em"
        textAnchor="end"
        className="fill-[#16a74e] font-normal"
      >
        Vaud
      </text>
    </svg>
  </div>
);
