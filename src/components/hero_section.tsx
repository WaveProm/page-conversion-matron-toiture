import Image from "next/image";
import type { ReactNode } from "react";
import { CallToAction, CallToActions } from "@/components/call_to_action";
import { DayNight } from "@/components/day_night";
import { DeadlineAmount, DeadlineCard } from "@/components/deadline_card";
import { LogoRibbon } from "@/components/logo_ribbon";
import { formatChf } from "@/lib/savings/format";
import {
  defaultSavingsOf,
  matronConstructionOffer,
} from "@/lib/savings/matron_construction_offer";
import heroStyles from "./hero_section.module.css";
import styles from "./savings_calculator.module.css";

const Badge = ({ children }: { children: ReactNode }) => (
  <li className="flex flex-auto items-center justify-center gap-1.5 rounded-[calc(var(--calculator-radius)_-_var(--calculator-gutter))] border border-white/20 px-2 py-1.5">
    {children}
  </li>
);

export const HeroSection = () => (
  <section
    className={`${styles.root} relative overflow-hidden bg-(--calculator-ink) [--savings-card:linear-gradient(160deg,rgb(255_255_255/0.1),rgb(255_255_255/0.04))] [--savings-edge:rgb(255_255_255/0.15)] [--savings-frame:rgb(255_255_255/0.07)] [--savings-gain-bright:#c9ffde] [--savings-gain:#6ee7a0] [--savings-hover:color-mix(in_oklab,var(--calculator-ink)_85%,transparent)] [--savings-line-low:rgb(255_255_255/0.05)] [--savings-line:rgb(255_255_255/0.15)] [--savings-muted:rgb(255_255_255/0.7)] [--savings-on-selected:var(--calculator-ink)] [--savings-radius:0.875rem] [--savings-selected:#fff] [--savings-wash:var(--calculator-ink)]`}
  >
    <DayNight
      day="/attic-bookshelf-day.png"
      night="/attic-bookshelf-night.png"
      sizes="100vw"
      preload
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-(--calculator-ink)/65"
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
    <div className="relative flex min-h-svh flex-col gap-8 pb-12 lg:pb-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-12 px-4 sm:px-6">
        <div className="flex flex-col items-start gap-5 sm:gap-6">
          <Image
            src="/ch.svg"
            alt=""
            width={512}
            height={512}
            preload
            className="size-10 md:size-24"
          />
          <Image
            src="/logo-matron-construction.svg"
            alt="Matron Construction"
            width={165}
            height={37}
            preload
            className="brightness-0 invert"
          />
        </div>
        <div>
          <p className="mb-3 text-[15px] leading-snug text-white/75">
            Aménagement des combles et surélévation
          </p>
          <h1 className="max-w-4xl text-[1.75rem] leading-[1.1] font-medium tracking-tight text-white sm:text-[2.5rem] lg:text-[3.5rem]">
            Transformez <em>complètement</em> votre toiture en volume{" "}
            <em>habitable</em> pour augmenter la <em>valeur</em> de votre
            maison.
          </h1>
          <div
            className={`${styles.bento} mt-5 max-w-xl text-(--calculator-ink) [--calculator-ink:#fff]`}
          >
            <DeadlineCard tone="gain" title="Avant le 1er janvier 2029">
              <DeadlineAmount label="Défiscalisable : jusqu'à">
                {formatChf(
                  defaultSavingsOf(matronConstructionOffer).deductibleCost,
                )}
              </DeadlineAmount>
            </DeadlineCard>
            <div className={`${styles.card} p-(--calculator-gutter)`}>
              <ul className="flex flex-wrap gap-(--calculator-gutter) text-[13px] leading-snug font-light text-[#fbbc04] tabular-nums sm:text-[15px]">
                <Badge>
                  <Image
                    src="/symbol-checkmark-shield-fill.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="size-[1.25em] shrink-0"
                  />
                  +10 ans de métier
                </Badge>
                <Badge>
                  <Image
                    src="/symbol-checkmark-shield-fill.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="size-[1.25em] shrink-0"
                  />
                  +200 clients
                </Badge>
                <Badge>
                  <Image
                    src="/google2025.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="size-[1.25em] shrink-0"
                  />
                  <Image
                    src="/five-stars.svg"
                    alt=""
                    width={80}
                    height={15}
                    className="h-[0.875em] w-auto shrink-0"
                  />
                  5/5 · 19 avis
                </Badge>
              </ul>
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
      <LogoRibbon />
    </div>
  </section>
);
