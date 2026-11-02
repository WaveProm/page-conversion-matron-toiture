import Image from "next/image";
import { BackgroundVideo } from "@/components/background_video";
import { MatronConstructionCalculator } from "@/components/matron_construction_calculator";
import { PlanSection } from "@/components/plan_section";
import { PriceSection } from "@/components/price_section";

const HomePage = () => (
  <>
    <header className="absolute top-5 left-4 sm:top-6 sm:left-6">
      <Image
        src="/logo-matron-construction.svg"
        alt="MATRON CONSTRUCTION"
        width={165}
        height={37}
        priority
        className="invert"
      />
    </header>
    <main>
      <div className="relative">
        <BackgroundVideo />
        <div className="mx-auto min-h-svh w-full max-w-2xl px-4 pt-18 pb-5 sm:px-6 sm:pb-6 lg:pt-6">
          <MatronConstructionCalculator />
        </div>
      </div>
      <PriceSection />
      <PlanSection />
    </main>
  </>
);

export default HomePage;
