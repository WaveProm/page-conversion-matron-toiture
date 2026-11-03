import Image from "next/image";
import { DayNight } from "@/components/day_night";
import { SectionLayout } from "@/components/section_layout";
import styles from "./savings_calculator.module.css";

export const HeroSection = () => (
  <SectionLayout
    video={
      <DayNight
        day="/attic-timber-frame-day.png"
        night="/attic-timber-frame-night.png"
        preload
      />
    }
  >
    <div className={styles.root}>
      <p className="mb-3 text-[15px] leading-snug text-(--calculator-muted)">
        Aménagement des combles et surélévation
      </p>
      <h1 className="text-[1.75rem] leading-[1.1] font-medium tracking-tight sm:text-[2.5rem] lg:text-[length:clamp(2.5rem,3.5vw,3.5rem)]">
        Transformez complètement votre toiture en volume habitable, et votre
        maison prend de la valeur.
      </h1>
      <a
        href="#plan-serenite"
        className="mt-7 inline-flex min-h-11 max-w-full items-center rounded-xl bg-(--calculator-ink) px-5 py-2.5 text-[15px] leading-snug font-medium text-white hover:bg-(--calculator-ink)/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink)"
      >
        Réservez votre visite technique offerte
      </a>
      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1">
        <Image src="/five-stars.svg" alt="" width={80} height={15} />
        <p className="text-[13px] text-(--calculator-muted)">
          5,0 · 19 avis Google de Mister renov'
        </p>
      </div>
    </div>
  </SectionLayout>
);
