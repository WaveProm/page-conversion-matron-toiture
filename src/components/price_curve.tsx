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
  <div className="mt-4 pb-6 pl-17 sm:pl-18">
    <svg
      aria-hidden="true"
      className="block h-64 w-full overflow-visible fill-(--calculator-ink) text-xs tracking-tight sm:h-80 sm:text-[13px]"
    >
      <g className="stroke-(--calculator-line)">
        {priceTicks.map(({ price, y }) => (
          <line key={price} x1="0" x2="100%" y1={y} y2={y} />
        ))}
        {yearTicks.map(({ year, x }) => (
          <line key={year} x1={x} x2={x} y1="0" y2="100%" />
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
        className="fill-none stroke-2"
      >
        <polyline
          points={vaud.points}
          vectorEffect="non-scaling-stroke"
          className="stroke-(--calculator-loss)"
        />
        <polyline
          points={geneve.points}
          vectorEffect="non-scaling-stroke"
          className="stroke-(--calculator-gain)"
        />
      </svg>
      <circle
        cx="100%"
        cy={vaud.endY}
        r="4"
        className="fill-(--calculator-loss)"
      />
      <circle
        cx="100%"
        cy={geneve.endY}
        r="4"
        className="fill-(--calculator-gain)"
      />
      {priceTicks.map(({ price, y }) => (
        <text key={price} x="-8" y={y} dy="0.35em" textAnchor="end">
          {formatChf(price)}
        </text>
      ))}
      {yearTicks.map(({ year, x }) => (
        <text key={year} x={x} y="100%" dy="1.6em" textAnchor="middle">
          {year}
        </text>
      ))}
      <text
        x="100%"
        y={geneve.endY}
        dx="-0.4em"
        dy="-0.85em"
        textAnchor="end"
        className="font-medium"
      >
        Genève
      </text>
      <text
        x="100%"
        y={vaud.endY}
        dx="-0.4em"
        dy="2.5em"
        textAnchor="end"
        className="font-medium"
      >
        Vaud
      </text>
    </svg>
  </div>
);
