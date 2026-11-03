import Image from "next/image";
import {
  CallToAction,
  CallToActionDetail,
  CallToActionDetails,
  CallToActions,
} from "@/components/call_to_action";
import { DayNight } from "@/components/day_night";
import heroStyles from "./hero_section.module.css";
import styles from "./savings_calculator.module.css";

export const HeroSection = () => (
  <section
    className={`${styles.root} relative overflow-hidden bg-(--calculator-ink)`}
  >
    <DayNight
      day="/attic-timber-frame-day.png"
      night="/attic-timber-frame-night.png"
      sizes="100vw"
      preload
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-(--calculator-ink)/50"
    />
    <div
      aria-hidden="true"
      className={`${heroStyles.blur} pointer-events-none absolute inset-x-0 bottom-0 h-[20%] *:absolute *:inset-0`}
    >
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
    <div className="relative mx-auto flex min-h-svh w-full max-w-[1440px] flex-col justify-between gap-12 pt-5 pb-12 text-white lg:w-[calc(100%-32px)] lg:gap-16 lg:py-[min(6%,86px)]">
      <div className="flex justify-center">
        <Image
          src="/logo-matron-construction.svg"
          alt="Matron Construction"
          width={165}
          height={37}
          preload
          className="block h-auto w-[286px] max-w-full brightness-0 invert"
        />
      </div>
      <div className="mx-[15px] flex flex-col items-start px-5 lg:mx-0 lg:px-[min(6%,86px)]">
        <h1 className="mb-4 text-[36px] leading-[1.06] font-medium tracking-tight lg:text-[50px]">
          Transformez complètement votre toiture en volume habitable, et votre
          maison prend de la valeur.
        </h1>
        <p className="mb-4 text-[17px] leading-[1.45]">
          Aménagement des combles et surélévation
        </p>
        <div className="mb-4 text-[22px] leading-[1.2] font-medium tracking-tight lg:text-[28px]">
          <p>10 ans de métier</p>
          <p>200 clients</p>
        </div>
        <div className="w-full md:w-fit">
          <div className="mb-4 border border-white/50 p-[2px] md:contain-inline-size">
            <div className="border border-white/50 p-4 backdrop-blur-xs">
              <p className="text-[17px] leading-[1.45]">
                « Travail soigné au-delà de nos espérances. Mon toit refait à
                neuf est le plus beau du quartier ! » - Brandon A.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                <Image src="/five-stars.svg" alt="" width={80} height={15} />
                <p className="text-[13px] text-white/80">
                  5,0 · 19 avis Google de Mister renov'
                </p>
              </div>
            </div>
          </div>
          <CallToActions>
            <CallToAction href="#plan-serenite">
              Réservez votre visite technique offerte
            </CallToAction>
            <CallToAction href="tel:+41774897864" tone="paper">
              +41 77 489 78 64
            </CallToAction>
          </CallToActions>
          <CallToActionDetails>
            <CallToActionDetail>Visite chez vous</CallToActionDetail>
            <CallToActionDetail>Étude de votre charpente</CallToActionDetail>
          </CallToActionDetails>
        </div>
      </div>
    </div>
  </section>
);
