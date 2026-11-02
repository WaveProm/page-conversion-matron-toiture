import type { ReactNode } from "react";
import { PlanBackgroundVideo } from "@/components/plan_background_video";
import styles from "./savings_calculator.module.css";

const PlanStep = ({
  railClassName,
  lineClassName,
  children,
}: {
  railClassName: string;
  lineClassName: string | null;
  children: ReactNode;
}) => (
  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 md:grid-cols-1 md:grid-rows-[auto_1fr] md:gap-y-3">
    <div
      aria-hidden="true"
      className={`flex flex-col items-center gap-1 md:flex-row md:pt-0 ${railClassName}`}
    >
      <span className="size-2.5 shrink-0 rounded-full bg-(--calculator-ink)" />
      {lineClassName !== null && (
        <span
          className={`min-h-0 min-w-0 flex-1 border-l-2 border-dotted border-(--calculator-muted) md:border-t-2 md:border-l-0 ${lineClassName}`}
        />
      )}
    </div>
    <div className="min-w-0">{children}</div>
  </div>
);

const stepTitleClassName =
  "mb-2 text-xl leading-7 font-extralight tracking-tight";

const stepTextClassName = "text-[13px] leading-relaxed";

export const PlanSection = () => (
  <section
    className={`${styles.root} relative isolate flex min-h-svh items-center overflow-hidden`}
  >
    <PlanBackgroundVideo />
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Votre plan sérénité
      </h2>
      <ol className={`${styles.bento} md:grid-cols-3`}>
        <li className={`${styles.card} min-w-0 p-4`}>
          <PlanStep
            railClassName="pt-2"
            lineClassName="-mb-11 md:mb-0 md:-mr-9"
          >
            <h3 className={stepTitleClassName}>Garanti</h3>
            <p className={stepTextClassName}>
              10 ans sur l'ensemble de vos travaux, sans franchise ni frais
              caché.
            </p>
          </PlanStep>
        </li>
        <li
          className={`${styles.card} grid min-w-0 gap-4 p-4 md:col-span-2 md:grid-cols-2`}
        >
          <PlanStep railClassName="pt-2" lineClassName="-mb-4 md:mb-0 md:-mr-3">
            <h3 className={stepTitleClassName}>Offert</h3>
            <p className={stepTextClassName}>
              Votre inspection CECB Plus d'une valeur de CHF 2'500 (obligatoire
              dès CHF 10'000 de subvention).
            </p>
          </PlanStep>
          <PlanStep railClassName="pt-1.5" lineClassName={null}>
            <p className={`${stepTextClassName} md:pt-9`}>
              Votre visite technique à domicile et votre dossier administratif.
            </p>
          </PlanStep>
        </li>
      </ol>
    </div>
  </section>
);
