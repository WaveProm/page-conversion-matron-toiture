import Image from "next/image";
import type { ReactNode } from "react";
import { PlanBackgroundVideo } from "@/components/plan_background_video";
import styles from "./savings_calculator.module.css";

const PlanStep = ({
  symbol,
  title,
  children,
}: {
  symbol: string;
  title: string;
  children: ReactNode;
}) => (
  <li className="group grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 sm:gap-x-4">
    <div aria-hidden="true" className="flex flex-col items-center">
      <Image src={symbol} alt="" width={28} height={28} />
      <span className="my-1 flex-1 border-l-2 border-dotted border-white/60 group-last:hidden" />
    </div>
    <div className="min-w-0 pb-5 sm:pb-7">
      <h3 className="text-[15px] leading-7 font-medium tracking-tight sm:text-[17px]">
        {title}
      </h3>
      <p className="text-xs leading-snug min-[375px]:text-[13px] sm:text-sm">
        {children}
      </p>
    </div>
  </li>
);

export const PlanSection = () => (
  <section
    className={`${styles.root} relative isolate flex min-h-svh items-center overflow-hidden`}
  >
    <PlanBackgroundVideo />
    <div className="mx-auto w-full max-w-xl px-4 py-12 sm:px-6">
      <article className={`${styles.bento} bg-[rgb(14_16_20/0.32)] text-white`}>
        <div className={`${styles.card} p-3 sm:p-8`}>
          <header className="flex items-start justify-between gap-4 border-b border-white/25 pb-4 sm:pb-5">
            <h2 className="text-[1.375rem] leading-8 font-medium tracking-tight sm:text-[1.75rem] sm:leading-9">
              Votre plan sérénité
            </h2>
            <Image
              src="/logo-matron-construction.svg"
              alt="MATRON CONSTRUCTION"
              width={124}
              height={28}
              className="mt-1 h-auto w-22 shrink-0 invert sm:w-31"
            />
          </header>
          <ol className="mt-5 grid auto-rows-fr sm:mt-7">
            <PlanStep
              symbol="/symbol-house-fill.svg"
              title="Visite technique offerte"
            >
              Recevez votre diagnostic complet et votre estimation à domicile,
              sans engagement.
            </PlanStep>
            <PlanStep symbol="/symbol-leaf-fill.svg" title="CECB Plus offert">
              D'une valeur de CHF 2'500 (obligatoire dès CHF 10'000 de
              subvention).
            </PlanStep>
            <PlanStep
              symbol="/symbol-folder-fill.svg"
              title="Dossier administratif géré"
            >
              Matron gère l'ensemble de votre administratif.
            </PlanStep>
            <PlanStep
              symbol="/symbol-checkmark-shield-fill.svg"
              title="Garantie 10 ans"
            >
              Matron reprend l'ensemble de vos travaux, sans franchise ni frais
              caché.
            </PlanStep>
          </ol>
          <footer className="border-t border-white/25 pt-4 sm:pt-5">
            <p className="text-xs leading-snug text-balance min-[375px]:text-[13px] sm:text-sm">
              Ce plan vous suit de la première visite à la fin de votre
              garantie. Vous décidez, estimation en main.
            </p>
          </footer>
        </div>
      </article>
    </div>
  </section>
);
