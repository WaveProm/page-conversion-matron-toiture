import { BackgroundVideo } from "@/components/background_video";
import { MatronConstructionCalculator } from "@/components/matron_construction_calculator";

const HomePage = () => (
  <>
    <BackgroundVideo />
    <main className="mx-auto w-full max-w-2xl px-4 py-5 sm:px-6 sm:py-6">
      <MatronConstructionCalculator />
    </main>
  </>
);

export default HomePage;
