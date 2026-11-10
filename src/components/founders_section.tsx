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
      <ol className="space-y-4">
        <li>
          <h3 className="text-xl font-medium tracking-tight sm:text-[1.375rem]">
            À 18 ans
          </h3>
          <p className="mt-1 text-[15px] leading-snug text-(--calculator-muted)">
            Formé chez son oncle couvreur, Dyon Matron se lance seul en réparant
            des fuites.
          </p>
        </li>
        <li>
          <h3 className="text-xl font-medium tracking-tight sm:text-[1.375rem]">
            10 ans et 300 clients plus tard
          </h3>
          <p className="mt-1 text-[15px] leading-snug text-(--calculator-muted)">
            Avec son frère Ryan, il fonde Matron Construction pour prendre moins
            de chantiers et donner plus de temps à chacun : ils vous
            accompagnent eux-mêmes dans votre projet, du premier rendez-vous à
            la fin du chantier.
          </p>
        </li>
      </ol>
    </div>
    <FoundersPortraits />
  </section>
);
