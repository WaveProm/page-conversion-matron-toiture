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
      sizes="(min-width: 1440px) 684px, 50vw"
      className="h-auto w-full"
    />
    <figcaption className="mt-3 text-[15px] leading-snug sm:text-lg">
      <p className="font-medium">{name}</p>
      <p className="text-(--calculator-muted)">{jobTitle}</p>
    </figcaption>
  </figure>
);

export const FoundersPortraits = () => (
  <div className="grid grid-cols-2 gap-x-4 px-4 sm:gap-x-6 sm:px-0">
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
