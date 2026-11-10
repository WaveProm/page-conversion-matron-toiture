import Image from "next/image";
import { PushIn } from "@/components/push_in";
import styles from "./day_night.module.css";

export const DayNight = ({
  day,
  night,
  preload = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  day: string;
  night: string;
  preload?: boolean;
  sizes?: string;
}) => (
  <PushIn>
    <Image
      src={day}
      alt=""
      fill
      preload={preload}
      quality={100}
      sizes={sizes}
      className="object-cover"
    />
    <Image
      src={night}
      alt=""
      fill
      quality={100}
      sizes={sizes}
      className={`${styles.night} object-cover will-change-[opacity]`}
    />
  </PushIn>
);
