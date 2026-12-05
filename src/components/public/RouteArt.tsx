import Image from "next/image";
import { cn } from "@/lib/utils";
import styles from "./RouteArt.module.css";

// Ported from the prototype's `art()` helper — the spinning-disc decoration
// next to marketing-page heroes.
export default function RouteArt() {
  return (
    // Paused while off-screen like the home and About loops (ANI-07).
    <div data-pause-offscreen className={styles["route-art"]}>
      <div className={cn(styles["art-disc"], "animate-about-float")}>
        <Image
          src="/images/music-mandi-logo.png"
          alt=""
          // Drawn at 143–223px: a 224px source keeps it sharp instead of
          // upscaling a 96px one (PERF-04).
          width={224}
          height={180}
        />
      </div>
    </div>
  );
}
