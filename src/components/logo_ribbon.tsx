import Image from "next/image";
import { MarqueeTrack } from "@/components/marquee_track";

const partnerLogos = [
  { src: "/velux-logo-juste.png", width: 800, height: 200 },
  { src: "/swisspor-logo.svg", width: 170, height: 48 },
  { src: "/challande-logo-juste.png", width: 500, height: 100 },
  { src: "/debrunner-acifer-logo.svg", width: 455, height: 112 },
  { src: "/sikkens-logo.svg", width: 2500, height: 1392 },
  { src: "/gutex-logo.svg", width: 2183, height: 638 },
];

export const LogoRibbon = () => (
  <div className="overflow-x-hidden py-6 [--marquee-gap:2rem] [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] lg:py-8 lg:[--marquee-gap:3rem]">
    <MarqueeTrack>
      {partnerLogos.map((logo) => (
        <Image
          key={logo.src}
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          quality={100}
          className="h-11 w-auto shrink-0 sm:h-14 object-contain brightness-0 invert"
        />
      ))}
    </MarqueeTrack>
  </div>
);
