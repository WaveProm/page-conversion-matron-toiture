import { PriceCurve } from "@/components/price_curve";
import styles from "./savings_calculator.module.css";

export const PriceSection = () => (
  <section
    className={`${styles.root} flex min-h-svh items-center bg-neutral-950`}
  >
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
      <article className={`${styles.bento} bg-neutral-900 text-white`}>
        <div className="p-3 sm:p-8">
          <header className="border-b border-white/25 pb-4 sm:pb-5">
            <h2 className="text-[length:clamp(2.625rem,11vw,4.5rem)] leading-[1.05] font-medium tracking-tight text-balance">
              <span className="block">
                CHF 15'590 <span className="whitespace-nowrap">le m²</span> à
                Genève.
              </span>{" "}
              <span className="block">CHF 10'062 à Vaud.</span>
            </h2>
            <p className="mt-4 text-[1.375rem] leading-8 font-medium tracking-tight text-balance sm:mt-5 sm:text-[1.75rem] sm:leading-9">
              <span className="block">
                C'est le prix <span className="whitespace-nowrap">d'un m²</span>{" "}
                de maison.
              </span>{" "}
              <span className="block">
                Personne ne le paie pour un grenier.
              </span>
            </p>
          </header>
          <figure className="mt-5 sm:mt-7">
            <figcaption className="text-[1.375rem] leading-8 font-medium tracking-tight text-balance sm:text-[1.75rem] sm:leading-9">
              <span className="whitespace-nowrap">+141 % à Genève</span> et{" "}
              <span className="whitespace-nowrap">+133 % à Vaud</span> depuis
              2001.
            </figcaption>
            <div className="mt-4 sm:mt-5">
              <PriceCurve />
            </div>
          </figure>
          <footer className="mt-5 border-t border-white/25 pt-4 sm:mt-7 sm:pt-5">
            <p className="text-xs leading-snug text-balance min-[375px]:text-[13px] sm:text-sm">
              Prix moyen d'offre des maisons, Neho, 31.10.2026. Évolution des
              maisons, RealAdvisor, 2001-2026.
            </p>
          </footer>
        </div>
      </article>
    </div>
  </section>
);
