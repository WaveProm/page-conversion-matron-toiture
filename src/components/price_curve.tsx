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
  lineClassName,
}: {
  column: PriceColumn;
  label: string;
  lineClassName: string;
}) => {
  const { points, milestones } = priceCurve(column);

  return (
    <svg
      role="img"
      aria-label={label}
      className="mt-6 mb-6 block h-36 w-[calc(100%-3rem)] overflow-visible fill-(--calculator-muted) text-xs font-light tracking-tight sm:mt-8 sm:h-40"
    >
      <g strokeDasharray="6 5" className="stroke-(--calculator-line)">
        {milestones.map(({ price, y }) => (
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
      >
        <polyline
          points={points}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`fill-none stroke-[1.5px] ${lineClassName}`}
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
