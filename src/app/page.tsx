import Image from "next/image";
import { BackgroundVideo } from "@/components/background_video";
import { FoundersSection } from "@/components/founders_section";
import { HeroSection } from "@/components/hero_section";
import { MatronConstructionCalculator } from "@/components/matron_construction_calculator";
import { PlanSection } from "@/components/plan_section";
import { PriceSection } from "@/components/price_section";
import { SectionLayout } from "@/components/section_layout";

const HomePage = () => (
  <>
    <header className="absolute top-5 left-4 z-10 sm:top-6 sm:left-6">
      <Image
        src="/logo-matron-construction.svg"
        alt="MATRON CONSTRUCTION"
        width={165}
        height={37}
        priority
        className="invert drop-shadow-[0_1px_6px_rgb(0_0_0/0.6)] lg:invert-0 lg:drop-shadow-none"
      />
    </header>
    <main>
      <HeroSection />
      <SectionLayout video={<BackgroundVideo />}>
        <MatronConstructionCalculator />
      </SectionLayout>
      <FoundersSection />
      <PriceSection />
      <PlanSection />
    </main>
  </>
);

export default HomePage;
