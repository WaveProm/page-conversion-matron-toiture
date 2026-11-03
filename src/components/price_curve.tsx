import {
  CURVE_VIEW_BOX,
  type PriceColumn,
  priceCurve,
  yearTicks,
} from "@/lib/house_prices/curve_geometry";
import { formatGrouped } from "@/lib/savings/format";

export const PriceCurve = ({
  column,
  label,
}: {
  column: PriceColumn;
  label: string;
}) => {
  const { points, area, milestones } = priceCurve(column);
  const fillId = `price-fill-${column}`;

  return (
    <svg
      role="img"
      aria-label={label}
      className="mt-6 mb-6 block h-36 w-[calc(100%-3rem)] overflow-visible fill-(--calculator-muted) text-xs font-light tracking-tight sm:mt-8 sm:h-40"
    >
      <g className="stroke-(--calculator-line)">
        {milestones.map(({ price, y }) => (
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
      >
        <defs>
          <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
            <stop
              offset="0"
              stopOpacity="0.3"
              className="[stop-color:var(--calculator-chart)]"
            />
            <stop
              offset="1"
              stopOpacity="0"
              className="[stop-color:var(--calculator-chart)]"
            />
          </linearGradient>
        </defs>
        <polygon points={area} fill={`url(#${fillId})`} />
        <polyline
          points={points}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--calculator-chart) stroke-2"
        />
      </svg>
      {milestones.map(({ price, y }) => (
        <text key={price} x="100%" y={y} dx="10" dy="0.35em">
          {formatGrouped(price)}
        </text>
      ))}
      {yearTicks.map(({ year, x, anchor, isKeptWhenNarrow }) => (
        <text
          key={year}
          x={x}
          y="100%"
          dy="1.6em"
          textAnchor={anchor}
          className={isKeptWhenNarrow ? undefined : "max-[359px]:hidden"}
        >
          {year}
        </text>
      ))}
    </svg>
  );
};
