import Image from "next/image";

const FounderPortrait = ({
  src,
  name,
  jobTitle,
}: {
  src: string;
  name: string;
  jobTitle: string;
}) => (
  <figure>
    <Image
      src={src}
      alt={name}
      width={2048}
      height={2048}
      quality={100}
      sizes="(min-width: 1440px) 684px, (min-width: 768px) 50vw, 100vw"
      className="h-auto w-full"
    />
    <figcaption className="mt-3 px-4 text-[15px] leading-snug sm:px-0 sm:text-lg">
      <p className="font-medium">{name}</p>
      <p className="text-(--calculator-muted)">{jobTitle}</p>
    </figcaption>
  </figure>
);

export const FoundersPortraits = () => (
  <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
    <FounderPortrait
      src="/dyon-matron-matron-construction.png"
      name="Dyon Matron"
      jobTitle="Fondateur"
    />
    <FounderPortrait
      src="/ryan-matron-matron-construction.png"
      name="Ryan Matron"
      jobTitle="Co-fondateur"
    />
  </div>
);
