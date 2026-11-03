import { FoundersPortraits } from "@/components/founders_portraits";
import styles from "./savings_calculator.module.css";

export const FoundersSection = () => (
  <section
    className={`${styles.root} mx-auto flex max-w-[1440px] flex-col gap-12 py-12 sm:px-6 lg:min-h-svh lg:justify-center lg:gap-16 lg:py-20`}
  >
    <div className="max-w-2xl px-4 sm:px-0">
      <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Matron Construction, par les fondateurs de Mister renov'
      </h2>
      <div className="space-y-3 text-[15px] leading-snug sm:text-lg">
        <p>
          À 18 ans, après un an chez son oncle couvreur, Dyon Matron se lance
          seul : il répare des fuites et nettoie des toits. Ses clients le
          recommandent, et avec son frère Ryan, les chantiers grandissent : plus
          de 200 en plus de 10 ans, de la charpente aux tuiles.
        </p>
        <p>
          Avec Matron Construction, ils transforment votre toiture en un seul
          mandat, et restent votre seul interlocuteur du premier rendez-vous à
          la fin du chantier.
        </p>
      </div>
    </div>
    <FoundersPortraits />
  </section>
);
