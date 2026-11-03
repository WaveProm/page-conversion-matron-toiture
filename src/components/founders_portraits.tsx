import Image from "next/image";

export const FoundersPortraits = () => (
  <div className="grid h-full grid-cols-2 content-center">
    <Image
      src="/dyon-matron-matron-construction.png"
      alt="Dyon Matron"
      width={2048}
      height={2048}
      quality={100}
      sizes="(min-width: 1024px) 25vw, 50vw"
      className="h-auto w-full"
    />
    <Image
      src="/ryan-matron-matron-construction.png"
      alt="Ryan Matron"
      width={2048}
      height={2048}
      quality={100}
      sizes="(min-width: 1024px) 25vw, 50vw"
      className="h-auto w-full"
    />
  </div>
);
