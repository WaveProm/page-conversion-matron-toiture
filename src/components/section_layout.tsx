import type { ReactNode } from "react";

export const SectionLayout = ({
  video,
  children,
}: {
  video: ReactNode;
  children: ReactNode;
}) => (
  <section className="lg:flex lg:min-h-svh lg:items-center lg:py-20">
    <div className="grid w-full lg:grid-cols-2">
      <div className="relative aspect-video overflow-hidden lg:aspect-auto">
        {video}
      </div>
      <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 lg:mx-0 lg:max-w-none lg:self-center lg:py-0 lg:pr-[11%] lg:pl-[16%]">
        {children}
      </div>
    </div>
  </section>
);
