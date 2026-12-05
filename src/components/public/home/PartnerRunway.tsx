import Image from "next/image";

type Logo = {
  src: string;
  alt: string;
  w: number;
  h: number;
};

// w/h are each logo's drawn size (its source aspect at the 58px row height),
// so the 2x candidates stay at 128–384px instead of 640px (PERF-04).
const LOGOS: Logo[] = [
  {
    src: "/silderlogo/TheOrchard.png",
    alt: "The Orchard logo",
    w: 160,
    h: 58,
  },
  {
    src: "/silderlogo/SonyMusic.png",
    alt: "Sony Music logo",
    w: 62,
    h: 58,
  },
  { src: "/silderlogo/Jazz.png", alt: "Jazz logo", w: 69, h: 58 },
  {
    src: "/silderlogo/TamashaMusic.png",
    alt: "Tamasha Music logo",
    w: 152,
    h: 58,
  },
];

// One copy of the belt is two logo sets (about 2,160px at 250px a logo), so
// the belt never runs out on screens up to that width; the track holds two
// copies for the seamless loop (ANI-03).
const COPY = [...LOGOS, ...LOGOS];

export default function PartnerRunway() {
  const doubled = [...COPY, ...COPY];
  return (
    <section
      data-pause-offscreen
      className="bg-mm-navy relative flex min-h-57.5 items-center overflow-hidden border-t border-b border-white/10 text-white"
    >
      <div className="eyebrow left-mm-gutter max-mm-sm:top-6 max-mm-sm:left-4.5 absolute top-7">
        Distribution and promotion partners
      </div>
      <div className="animate-marquee flex w-max items-center gap-5 py-15">
        {/* The second copy only makes the loop seamless: it is hidden from
            assistive tech, so each partner is announced once (A11Y-26). */}
        {doubled.map((logo, i) => (
          <div
            key={`${logo.alt}-${i}`}
            aria-hidden={i >= LOGOS.length || undefined}
            className="max-mm-sm:h-19.5 max-mm-sm:w-47.5 grid h-23 w-62.5 place-items-center overflow-hidden"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.w}
              height={logo.h}
              className="max-mm-sm:h-mm-xl h-14.5 w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
