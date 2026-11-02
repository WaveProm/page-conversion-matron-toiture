import { BackgroundVideo } from "@/components/background_video";
import { MatronConstructionCalculator } from "@/components/matron_construction_calculator";

const HomePage = () => (
  <>
    <BackgroundVideo />
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-14">
      <MatronConstructionCalculator />
    </main>
  </>
);

export default HomePage;
