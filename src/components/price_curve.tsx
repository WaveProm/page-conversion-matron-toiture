import {
  CURVE_VIEW_BOX,
  indexLinePoints,
  indexTicks,
  yearTicks,
} from "@/lib/house_prices/curve_geometry";

const chartLabel = "Prix des maisons en Région lémanique, indice 100 en 2000";

export const PriceCurve = () => (
  <>
    <p className="mt-6 text-[15px] font-light text-balance sm:mt-8 sm:text-lg">
      {chartLabel}
    </p>
    <svg
      role="img"
      aria-label={chartLabel}
      className="mt-3 mb-6 block h-36 w-[calc(100%-2.25rem)] overflow-visible fill-(--calculator-muted) text-xs font-light tracking-tight sm:h-40"
    >
      <g strokeDasharray="6 5" className="stroke-(--calculator-line)">
        {indexTicks.map(({ value, y }) => (
          <line key={value} x1="0" x2="100%" y1={y} y2={y} />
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
          points={indexLinePoints}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--calculator-ink) stroke-[1.5px]"
        />
      </svg>
      {indexTicks.map(({ value, y }) => (
        <text key={value} x="100%" y={y} dx="10" dy="0.35em">
          {value}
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
  </>
);
