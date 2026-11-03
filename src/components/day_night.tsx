import Image from "next/image";
import styles from "./day_night.module.css";

export const DayNight = ({ day, night }: { day: string; night: string }) => (
  <>
    <Image
      src={day}
      alt=""
      fill
      quality={100}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className="object-cover"
    />
    <Image
      src={night}
      alt=""
      fill
      quality={100}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className={`${styles.night} object-cover will-change-[opacity]`}
    />
  </>
);
