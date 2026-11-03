import Image from "next/image";
import type { ReactNode } from "react";
import { CallToAction, CallToActions } from "@/components/call_to_action";
import { DayNight } from "@/components/day_night";
import heroStyles from "./hero_section.module.css";
import styles from "./savings_calculator.module.css";

const Badge = ({ children }: { children: ReactNode }) => (
  <li className="rounded-[calc(var(--calculator-radius)_-_var(--calculator-gutter))] border border-white/25 bg-white/10 px-[0.5em] py-[0.2em] text-(length:--hero-display-size) leading-[1.1] text-white tabular-nums backdrop-blur-md sm:rounded-(--calculator-radius) lg:rounded-[calc(var(--calculator-radius)_+_var(--calculator-gutter))]">
    {children}
  </li>
);

export const HeroSection = () => (
  <section
    className={`${styles.root} relative overflow-hidden bg-(--calculator-ink) [--savings-card:rgb(255_255_255/0.07)] [--savings-edge:rgb(255_255_255/0.15)] [--savings-frame:rgb(255_255_255/0.07)] [--savings-hover:rgb(255_255_255/0.15)] [--savings-line-low:rgb(255_255_255/0.15)] [--savings-line:rgb(255_255_255/0.15)] [--savings-muted:rgb(255_255_255/0.7)] [--savings-on-selected:var(--calculator-ink)] [--savings-selected:#fff] [--savings-wash:rgb(255_255_255/0.07)]`}
  >
    <DayNight
      day="/attic-bookshelf-day.png"
      night="/attic-bookshelf-night.png"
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
    <div className="relative mx-auto flex min-h-svh w-full max-w-[1440px] flex-col justify-between gap-12 px-4 pt-5 pb-12 sm:px-6 sm:pt-6 lg:pb-16">
      <Image
        src="/logo-matron-construction.svg"
        alt="Matron Construction"
        width={165}
        height={37}
        preload
        className="self-start brightness-0 invert"
      />
      <div className="[--hero-display-size:1.75rem] sm:[--hero-display-size:2.5rem] lg:[--hero-display-size:3.5rem]">
        <p className="mb-3 text-[15px] leading-snug text-white/75">
          Aménagement des combles et surélévation
        </p>
        <h1 className="max-w-4xl text-(length:--hero-display-size) leading-[1.1] font-medium tracking-tight text-white">
          Transformez complètement votre toiture en volume habitable, et votre
          maison prend de la valeur.
        </h1>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          <Badge>+10 ans de métier</Badge>
          <Badge>+200 clients</Badge>
        </ul>
        <div className={`${styles.bento} mt-6 max-w-xl text-white`}>
          <div className={`${styles.card} p-5 sm:p-6`}>
            <p className="text-[15px] leading-snug">
              « Travail soigné au-delà de nos espérances. Mon toit refait à neuf
              est le plus beau du quartier ! » - Brandon A.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <Image
                src="/google2025.svg"
                alt=""
                width={28}
                height={28}
                className="shrink-0"
              />
              <Image src="/five-stars.svg" alt="" width={80} height={15} />
              <p className="text-[13px] text-(--calculator-muted)">
                5,0 · 19 avis Google de Mister renov'
              </p>
            </div>
          </div>
          <div className={`${styles.card} p-(--calculator-gutter)`}>
            <CallToActions>
              <CallToAction href="#plan-serenite">
                Réservez votre visite technique offerte
              </CallToAction>
              <CallToAction href="tel:+41774897864" tone="secondary">
                +41 77 489 78 64
              </CallToAction>
            </CallToActions>
          </div>
        </div>
      </div>
    </div>
  </section>
);
