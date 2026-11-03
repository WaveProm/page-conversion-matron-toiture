import Image from "next/image";
import type { ReactNode } from "react";
import { CallToAction, CallToActions } from "@/components/call_to_action";
import { DayNight } from "@/components/day_night";
import { CheckmarkCircle } from "@/components/deadline_card";
import { LogoRibbon } from "@/components/logo_ribbon";
import { formatChf } from "@/lib/savings/format";
import {
  defaultSavingsOf,
  matronConstructionOffer,
} from "@/lib/savings/matron_construction_offer";
import heroStyles from "./hero_section.module.css";
import styles from "./savings_calculator.module.css";

const Badge = ({ children }: { children: ReactNode }) => (
  <li
    className={`${styles.card} flex min-w-0 flex-col items-center justify-center gap-1.5 px-2 py-3 text-center text-balance`}
  >
    {children}
  </li>
);

const Shield = () => (
  <span
    aria-hidden="true"
    className="size-[1.25em] shrink-0 bg-(--hero-star) [mask:url(/symbol-checkmark-shield-fill.svg)_center/contain_no-repeat]"
  />
);

export const HeroSection = () => (
  <section
    className={`${styles.root} relative overflow-hidden bg-(--calculator-ink) [--savings-card:linear-gradient(160deg,rgb(255_255_255/0.1),rgb(255_255_255/0.04))] [--savings-edge:rgb(255_255_255/0.15)] [--savings-frame:rgb(255_255_255/0.07)] [--savings-gain-bright:#c9ffde] [--savings-gain:#6ee7a0] [--savings-hover:color-mix(in_oklab,var(--calculator-ink)_85%,transparent)] [--savings-line-low:rgb(255_255_255/0.05)] [--savings-line:rgb(255_255_255/0.15)] [--savings-muted:rgb(255_255_255/0.7)] [--savings-on-selected:#000] [--savings-radius:0.875rem] [--savings-selected:#fff] [--savings-wash:#000]`}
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
    <div className="relative flex min-h-svh flex-col gap-4 pb-12 lg:pb-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-12 px-4 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <Image
            src="/logo-matron-construction.svg"
            alt="Matron Construction"
            width={165}
            height={37}
            preload
            className="h-10 w-auto brightness-0 invert md:h-14"
          />
          <Image
            src="/ch.svg"
            alt=""
            width={512}
            height={512}
            preload
            className="size-10 md:size-14"
          />
        </div>
        <div>
          <h1 className="max-w-4xl text-[1.75rem] leading-[1.1] font-medium tracking-tight text-white sm:text-[2.5rem] lg:text-[3.5rem]">
            Transformez <em>complètement</em> votre toiture en volume{" "}
            <em>habitable</em> pour augmenter la <em>valeur</em> de votre
            maison.
          </h1>
          <div
            className={`${styles.bento} mt-5 w-fit max-w-full text-(--calculator-ink) [--calculator-ink:#fff]`}
          >
            <div
              className={`${styles.card} @container flex min-w-0 flex-col p-4 text-(--calculator-gain)`}
            >
              <h2 className="text-[13px]">Avant le 1er janvier 2029</h2>
              <p className="mt-3 flex items-center gap-2 border-t border-(--calculator-line-low) pt-2.5 text-xs">
                <CheckmarkCircle />
                Votre projet défiscalisable : jusqu'à
              </p>
              <p className="mt-1 text-[length:clamp(1.5rem,9cqw,2rem)] leading-none font-extralight tracking-tight tabular-nums [overflow-wrap:anywhere]">
                {formatChf(
                  defaultSavingsOf(matronConstructionOffer).deductibleCost,
                )}
              </p>
            </div>
            <ul className="grid grid-cols-3 gap-(--calculator-gutter) text-[13px] leading-snug font-light tabular-nums [--hero-star:#fbbc04] sm:text-[15px]">
              <Badge>
                <Shield />
                <span>
                  <span className="text-(--hero-star)">+10</span> ans de
                  métier
                </span>
              </Badge>
              <Badge>
                <Shield />
                <span>
                  <span className="text-(--hero-star)">+200</span> clients
                </span>
              </Badge>
              <Badge>
                <Image
                  src="/google2025.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="size-[1.25em] shrink-0"
                />
                <span className="flex flex-wrap items-center justify-center gap-1">
                  <Image
                    src="/five-stars.svg"
                    alt=""
                    width={80}
                    height={15}
                    className="h-[0.875em] w-auto shrink-0"
                  />
                  5/5
                </span>
              </Badge>
            </ul>
            <div
              className={`${styles.card} px-(--calculator-gutter) py-[calc(var(--calculator-gutter)_-_1px)]`}
            >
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
