import Image from "next/image";
import styles from "./logo_ribbon.module.css";

const partnerLogos = [
  { src: "/velux-logo-juste.png", width: 800, height: 200 },
  { src: "/swisspor-logo.svg", width: 170, height: 48 },
  { src: "/challande-logo-juste.png", width: 500, height: 100 },
  { src: "/debrunner-acifer-logo.svg", width: 455, height: 112 },
  { src: "/sikkens-logo.svg", width: 2500, height: 1392 },
  { src: "/gutex-logo.svg", width: 2183, height: 638 },
];

const passes = [0, 1, 2];

export const LogoRibbon = () => (
  <div aria-hidden="true" className={`${styles.ribbon} overflow-hidden`}>
    <div className={`${styles.track} flex w-max will-change-transform`}>
      {passes.flatMap((pass) =>
        partnerLogos.map((logo) => (
          <Image
            key={`${pass}-${logo.src}`}
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            quality={100}
            className="mx-12 h-10 w-auto shrink-0 object-contain brightness-0 invert md:h-12"
          />
        )),
      )}
    </div>
  </div>
);
