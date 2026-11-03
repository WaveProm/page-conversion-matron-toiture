import { CantonTabs } from "@/components/canton_tabs";
import { PlanBackgroundVideo } from "@/components/plan_background_video";
import { PriceCurve } from "@/components/price_curve";
import { SectionLayout } from "@/components/section_layout";
import {
  latestPriceOf,
  type PriceColumn,
} from "@/lib/house_prices/curve_geometry";
import { formatGrouped } from "@/lib/savings/format";
import styles from "./savings_calculator.module.css";

const CantonPrice = ({
  column,
  label,
  lineClassName,
}: {
  column: PriceColumn;
  label: string;
  lineClassName: string;
}) => (
  <>
    <p className="mt-6 text-[15px] font-light sm:mt-7 sm:text-lg">{label}</p>
    <p className="mt-6 text-[length:clamp(2.5rem,10cqw,3.5rem)] leading-none font-extralight tracking-tight sm:mt-9 md:text-[3.5rem]">
      <span className="text-[15px] font-light tracking-normal sm:text-lg">
        env.
      </span>{" "}
      {formatGrouped(latestPriceOf(column))}{" "}
      <span className="text-xs font-light tracking-normal text-(--calculator-muted)">
        CHF
      </span>
    </p>
    <PriceCurve column={column} label={label} lineClassName={lineClassName} />
  </>
);

export const PriceSection = () => (
  <SectionLayout video={<PlanBackgroundVideo />}>
    <div className={styles.root}>
      <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Investissez dans votre surface habitable, augmentez la valeur de votre
        bien.
      </h2>
      <div className={`${styles.bento} bg-[rgb(14_16_20/0.32)]`}>
        <div className={`${styles.card} @container min-w-0 p-5 sm:p-7`}>
          <CantonTabs
            geneve={
              <CantonPrice
                column="geneve_chf_m2"
                label="Prix moyen au m² d'une maison à Genève"
                lineClassName="stroke-[#ffd100]"
              />
            }
            vaud={
              <CantonPrice
                column="vaud_chf_m2"
                label="Prix moyen au m² d'une maison à Vaud"
                lineClassName="stroke-[#16a74e]"
              />
            }
          />
        </div>
      </div>
    </div>
  </SectionLayout>
);
