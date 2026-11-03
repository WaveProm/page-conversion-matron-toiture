import { FoundersPortraits } from "@/components/founders_portraits";
import { SectionLayout } from "@/components/section_layout";
import styles from "./savings_calculator.module.css";

export const FoundersSection = () => (
  <SectionLayout video={<FoundersPortraits />}>
    <div className={styles.root}>
      <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Matron Construction, par les fondateurs de Mister renov'
      </h2>
      <div className={styles.bento}>
        <div
          className={`${styles.card} space-y-3 p-5 text-[15px] leading-snug sm:p-6`}
        >
          <p>
            À 18 ans, après un an chez son oncle couvreur, Dyon Matron se lance
            seul : il répare des fuites et nettoie des toits. Ses clients le
            recommandent, et avec son frère Ryan, les chantiers grandissent :
            plus de 200 en plus de 10 ans, de la charpente aux tuiles.
          </p>
          <p>
            Avec Matron Construction, ils transforment votre toiture en un seul
            mandat, et restent votre seul interlocuteur du premier rendez-vous à
            la fin du chantier.
          </p>
        </div>
      </div>
    </div>
  </SectionLayout>
);
