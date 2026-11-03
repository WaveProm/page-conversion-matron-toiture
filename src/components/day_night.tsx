import Image from "next/image";
import styles from "./day_night.module.css";

export const DayNight = ({
  day,
  night,
  preload = false,
}: {
  day: string;
  night: string;
  preload?: boolean;
}) => (
  <>
    <Image
      src={day}
      alt=""
      fill
      preload={preload}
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
