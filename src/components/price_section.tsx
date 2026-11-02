import { PlanBackgroundVideo } from "@/components/plan_background_video";
import { PriceCurve } from "@/components/price_curve";
import { formatGrouped } from "@/lib/savings/format";
import styles from "./savings_calculator.module.css";

const romandyAverageChfM2 = 8500;

export const PriceSection = () => (
  <section
    className={`${styles.root} relative isolate flex min-h-svh items-center overflow-hidden`}
  >
    <PlanBackgroundVideo />
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Augmentez votre surface habitable, augmentez la valeur de votre bien.
      </h2>
      <div className={`${styles.bento} bg-[rgb(14_16_20/0.32)]`}>
        <div className={`${styles.card} @container min-w-0 p-5 sm:p-7`}>
          <p className="text-[15px] font-light sm:text-lg">
            Prix moyen au m² en Suisse romande
          </p>
          <p className="mt-6 text-[length:clamp(2.5rem,10cqw,3.5rem)] leading-none font-extralight tracking-tight sm:mt-9 md:text-[3.5rem]">
            <span className="text-[15px] font-light tracking-normal sm:text-lg">
              env.
            </span>{" "}
            {formatGrouped(romandyAverageChfM2)}{" "}
            <span className="text-xs font-light tracking-normal text-(--calculator-muted)">
              CHF
            </span>
          </p>
          <PriceCurve />
          <p className="mt-3 text-xs font-light text-balance text-(--calculator-muted)">
            Moyenne calculée d'après les prix d'offre Neho, octobre 2026. Indice
            de transaction : Wüest Partner, via l'Office fédéral du logement.
          </p>
        </div>
      </div>
    </div>
  </section>
);
