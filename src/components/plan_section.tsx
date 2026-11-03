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
  <li
    className={`${styles.card} grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 p-4 sm:gap-x-4 sm:p-5`}
  >
    <Image src={symbol} alt="" width={28} height={28} />
    <div className="min-w-0">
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
      <header className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-medium tracking-tight sm:text-[1.75rem]">
          Votre plan sérénité
        </h2>
        <Image
          src="/logo-matron-construction.svg"
          alt="MATRON CONSTRUCTION"
          width={124}
          height={28}
          className="h-auto w-22 shrink-0 invert sm:w-31"
        />
      </header>
      <ol className={`${styles.bento} bg-[rgb(14_16_20/0.32)] text-white`}>
        <PlanStep
          symbol="/symbol-pencil-and-ruler-fill.svg"
          title="Votre visite technique offerte"
        >
          Recevez votre diagnostic complet et votre estimation à domicile, sans
          engagement.
        </PlanStep>
        <PlanStep symbol="/symbol-leaf-fill.svg" title="Votre CECB Plus offert">
          D'une valeur de CHF 2'500 (obligatoire dès CHF 10'000 de subvention).
        </PlanStep>
        <PlanStep
          symbol="/symbol-folder-fill.svg"
          title="Votre dossier administratif complètement géré"
        >
          Matron gère l'ensemble de votre administratif.
        </PlanStep>
        <PlanStep
          symbol="/symbol-checkmark-shield-fill.svg"
          title="Votre garantie 10 ans"
        >
          Matron reprend l'ensemble de vos travaux, sans franchise ni frais
          caché.
        </PlanStep>
      </ol>
    </div>
  </section>
);
