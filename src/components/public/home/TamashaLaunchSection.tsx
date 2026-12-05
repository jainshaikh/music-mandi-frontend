import Image from "next/image";
import LazyVideo from "@/components/public/LazyVideo";

export default function TamashaLaunchSection() {
  return (
    <section
      id="tamasha-launch"
      // The nav tints itself while this bright band is under it (VIS-05).
      data-nav-bright
      // Text left, video right on large screens (1024px+); stacked on
      // tablets and phones.
      className="px-mm-gutter bg-amber-300 py-16 text-neutral-950 md:py-24 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12"
    >
      <div className="max-w-5xl">
        <div className="eyebrow">Music Mandi × Jazz</div>
        <Image
          src="/silderlogo/TamashaMusic.png"
          alt="Tamasha Music"
          // The partner-belt file (identical bytes; one copy per visit,
          // PERF-09), at its drawn 72px height (PERF-04).
          width={189}
          height={72}
          className="mt-2.5 mb-3.5 h-18 w-auto max-w-70 object-contain"
        />
        <h2 className="my-5 max-w-5xl text-5xl leading-none font-bold tracking-tighter text-balance break-normal sm:text-6xl md:text-7xl lg:mb-0 lg:text-6xl xl:text-7xl">
          Launching a weekly home for original Pakistani music.
        </h2>
      </div>
      {/* Approved looping video (QA MM-002). A 16:9 box matching the
          1280×720 source, so phones see the whole frame instead of a narrow
          object-cover slice; capped at 760px tall when stacked on wide
          screens. */}
      <div className="relative mt-6 aspect-video max-h-190 w-full overflow-hidden rounded-2xl border border-black/16 bg-neutral-950 shadow-2xl md:mt-9 md:rounded-3xl lg:mt-0">
        <LazyVideo
          src="/assets/tamasha-weekly-desktop.mp4"
          mobileSrc="/assets/tamasha-weekly-640.mp4"
          poster="/assets/tamasha-weekly-desktop.webp"
          mobilePoster="/assets/tamasha-weekly-640.webp"
          className="absolute inset-0 h-full w-full object-cover"
          label="Tamasha Music video"
        />
      </div>
    </section>
  );
}
