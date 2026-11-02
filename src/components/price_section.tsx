import { PlanBackgroundVideo } from "@/components/plan_background_video";
import { PriceCurve } from "@/components/price_curve";
import styles from "./savings_calculator.module.css";

export const PriceSection = () => (
  <section
    className={`${styles.root} relative isolate flex min-h-svh items-center overflow-hidden`}
  >
    <PlanBackgroundVideo />
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <div className={styles.bento}>
        <div className={`${styles.card} min-w-0 p-4`}>
          <h2 className="text-[1.375rem] leading-8 font-medium tracking-tight text-balance sm:text-[1.75rem] sm:leading-9">
            <span className="block">
              CHF 15'590 <span className="whitespace-nowrap">le m²</span> à
              Genève.
            </span>{" "}
            <span className="block">CHF 10'062 à Vaud.</span>
          </h2>
          <p className="mt-2 text-[15px] leading-7 tracking-tight text-balance sm:text-[17px]">
            <span className="block">
              C'est le prix <span className="whitespace-nowrap">d'un m²</span>{" "}
              de maison.
            </span>{" "}
            <span className="block">Personne ne le paie pour un grenier.</span>
          </p>
        </div>
        <figure className={`${styles.card} min-w-0 p-4`}>
          <figcaption className="text-[1.375rem] leading-8 font-medium tracking-tight text-balance sm:text-[1.75rem] sm:leading-9">
            <span className="whitespace-nowrap">+141 % à Genève</span> et{" "}
            <span className="whitespace-nowrap">+133 % à Vaud</span> depuis
            2001.
          </figcaption>
          <PriceCurve />
          <p className="mt-3 border-t border-(--calculator-line-low) pt-2.5 text-xs text-(--calculator-ink)">
            Prix moyen d'offre des maisons, Neho, 31.10.2026. Évolution des
            maisons, RealAdvisor, 2001-2026.
          </p>
        </figure>
      </div>
    </div>
  </section>
);
