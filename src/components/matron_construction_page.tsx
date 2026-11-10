import type { ReactNode } from "react";
import { BackgroundVideo } from "@/components/background_video";
import { FoundersSection } from "@/components/founders_section";
import { HeroSection } from "@/components/hero_section";
import { MatronConstructionCalculator } from "@/components/matron_construction_calculator";
import { PlanSection } from "@/components/plan_section";
import { PriceSection } from "@/components/price_section";
import { SectionLayout } from "@/components/section_layout";

export const MatronConstructionPage = ({ title }: { title: ReactNode }) => (
  <main>
    <HeroSection title={title} />
    <SectionLayout video={<BackgroundVideo />}>
      <MatronConstructionCalculator />
    </SectionLayout>
    <FoundersSection />
    <PriceSection />
    <PlanSection />
  </main>
);
