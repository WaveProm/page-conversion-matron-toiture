import Image from "next/image";
import styles from "./plan_day_night.module.css";

export const PlanDayNight = () => (
  <>
    <Image
      src="/attic-day.png"
      alt=""
      fill
      quality={100}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className="object-cover"
    />
    <Image
      src="/attic-night.png"
      alt=""
      fill
      quality={100}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className={`${styles.night} object-cover will-change-[opacity]`}
    />
  </>
);
