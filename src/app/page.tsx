import { DayNight } from "@/components/day_night";
import { FoundersSection } from "@/components/founders_section";
import { HeroSection } from "@/components/hero_section";
import { MatronConstructionCalculator } from "@/components/matron_construction_calculator";
import { PlanSection } from "@/components/plan_section";
import { PriceSection } from "@/components/price_section";
import { SectionLayout } from "@/components/section_layout";

const HomePage = () => (
  <main>
    <HeroSection />
    <SectionLayout
      video={
        <div className="absolute inset-y-0 right-0 -left-[14%] lg:left-0">
          <DayNight
            day="/attic-timber-frame-day.png"
            night="/attic-timber-frame-night.png"
            sizes="(min-width: 1024px) 50vw, 114vw"
          />
        </div>
      }
    >
      <MatronConstructionCalculator />
    </SectionLayout>
    <FoundersSection />
    <PriceSection />
    <PlanSection />
  </main>
);

export default HomePage;
