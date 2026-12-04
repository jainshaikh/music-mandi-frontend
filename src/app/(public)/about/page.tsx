import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import PageShell from "@/components/public/PageShell";
import Reveal from "@/components/public/Reveal";
import StoryCopy, {
  type StoryParagraph,
} from "@/components/public/about/StoryCopy";

const TITLE = "Building the Music Industry Pakistan Should Have Had";
const DESCRIPTION =
  "A label, a rights business, and a platform built to give Pakistani artists global reach and a fair share of what they create.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const STORY: StoryParagraph[] = [
  {
    text: "For centuries, this land has sung in colour. The qawwali of Lahore. The pop of Karachi. Balochi rubab, Sindhi Sufi verse, Pashto rabab, Punjabi dhol. A country that has never once run short of sound.",
  },
  {
    text: "What it has run short of is everything around the sound.",
    pull: true,
  },
  {
    text: "Records made in bedrooms and never released. Songs that travelled widely with nobody collecting on them. Artists signing agreements they could not properly track. Catalogs sitting unclaimed while the streams kept counting.",
  },
  {
    text: "Music Mandi was born to build that system.",
    pull: true,
    gradient: true,
  },
  {
    text: "We are building the operating layer around Pakistani music: professional distribution, rights management, transparent royalty reporting, release infrastructure, artist development, and national amplification.",
  },
];

const PILLARS = [
  {
    title: "Mission",
    text: "Give Pakistani artists global reach, honest ownership, fair value, and stronger release infrastructure.",
  },
  {
    title: "Vision",
    text: "A Pakistan that exports music with systems, standards, and scale built for a global market.",
  },
  {
    title: "Fair rights",
    text: "Clear contracts, readable splits, auditable reporting, and ownership records that stay visible.",
  },
];

const PARTNERS = [
  {
    name: "Sony Music",
    role: "Global distribution",
    logo: "/silderlogo/SonyMusic.png",
    width: 250,
    height: 233,
  },
  {
    name: "Tamasha Music",
    role: "Weekly original music platform",
    logo: "/silderlogo/TamashaMusic.png",
    width: 197,
    height: 75,
  },
  {
    name: "Jazz",
    role: "National promotion",
    logo: "/silderlogo/Jazz.png",
    width: 250,
    height: 210,
  },
];

// Equaliser bar heights under the hero disc, cycled across the bars.
const BAR_HEIGHTS = ["h-3.5", "h-5", "h-7", "h-9", "h-10", "h-12", "h-14"];

const SECTION = "border-b border-white/8 py-16 lg:py-24";
const H2 =
  "mt-3 mb-7 text-5xl leading-none font-bold tracking-tighter text-balance sm:text-7xl lg:text-8xl";
const COPY = "max-w-4xl text-lg leading-relaxed text-slate-300 lg:text-2xl";

function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/music-mandi-logo.png"
      alt=""
      width={640}
      height={514}
      className={cn("object-contain", className)}
    />
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <div className="page-wrap">
        {/* Hero — bleeds to the screen edges like the home hero. */}
        <section className="-mx-mm-gutter px-mm-gutter relative flex items-center overflow-hidden border-b border-white/8 py-16 lg:min-h-svh lg:py-0">
          <div className="bg-mm-grid absolute inset-0 opacity-70" />
          <div className="relative grid w-full items-center gap-12 lg:grid-cols-5 lg:gap-20">
            <Reveal soft className="max-w-4xl lg:col-span-3">
              <span className="route-kicker">About Music Mandi</span>
              <h1 className="sm:text-mm-hero leading-mm-hero tracking-mm-hero mt-3.5 mb-7 text-6xl font-bold text-balance">
                {TITLE}
              </h1>
              <p className="max-w-2xl text-lg leading-normal text-slate-200 lg:text-2xl">
                {DESCRIPTION}
              </p>
              <div className="mt-8 flex">
                <Link className="btn fill" href="/artists/submit">
                  Submit Your Music
                </Link>
              </div>
            </Reveal>

            <div
              aria-hidden="true"
              className="relative grid min-h-80 place-items-center lg:col-span-2 lg:min-h-130"
            >
              <div className="bg-mm-brand-1/20 absolute size-80 rounded-full blur-3xl" />
              <div className="animate-about-breathe border-mm-brand-1/25 absolute aspect-square w-4/5 rounded-full border" />
              <div className="animate-about-breathe border-mm-brand-1/25 absolute aspect-square w-full rounded-full border delay-1500" />
              <div className="bg-mm-record animate-orbit-spin grid aspect-square w-64 place-items-center rounded-full border-8 border-white/8 shadow-2xl shadow-black/50 sm:w-80 lg:w-96">
                <div className="from-mm-brand-1 to-mm-brand-2 shadow-mm-brand-1/40 grid aspect-square w-2/5 place-items-center rounded-full bg-linear-to-br shadow-2xl">
                  <Logo className="w-2/3" />
                </div>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex h-14 items-end justify-center gap-1.5 lg:h-20">
                {Array.from({ length: 22 }, (_, i) => (
                  <i
                    key={i}
                    className={cn(
                      "animate-about-bar from-mm-brand-1 to-mm-brand-2 w-1 rounded-full bg-linear-to-b",
                      BAR_HEIGHTS[i % BAR_HEIGHTS.length],
                    )}
                    // Each bar is offset a little further through the cycle.
                    style={{ animationDelay: `${i * -60}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why we exist */}
        <section
          className={cn(
            SECTION,
            "grid items-center gap-12 lg:grid-cols-5 lg:gap-20",
          )}
        >
          <Reveal soft className="lg:col-span-2">
            <span className="route-kicker">Why we exist</span>
            <h2 className={H2}>Talent Was Never the Issue</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300 lg:text-xl">
              Pakistani music has shaped culture far beyond its borders. Qawwali
              filled concert halls in Europe. New independent artists continue
              to move audiences across genres, languages, and regions. What has
              been missing is the infrastructure around the music.
            </p>
          </Reveal>
          <Reveal
            soft
            as="figure"
            className="group relative min-h-90 overflow-hidden rounded-3xl border border-white/10 bg-white/3 shadow-2xl lg:col-span-3 lg:min-h-140"
          >
            <Image
              src="/images/about/artists-group.webp"
              alt="Pakistani artists in a contemporary music setting"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="scale-102 object-cover transition-transform duration-1000 ease-out group-hover:scale-106 group-data-revealed:scale-106"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent to-50%" />
            <div className="bg-mm-grid absolute inset-0 opacity-50" />
            <div className="animate-about-scan via-mm-brand-1 shadow-mm-brand-1/50 absolute inset-x-0 top-1/5 h-0.5 bg-linear-to-r from-transparent to-transparent shadow-lg" />
          </Reveal>
        </section>

        {/* Quote — full bleed, like the hero. */}
        <section className="-mx-mm-gutter px-mm-gutter relative grid place-items-center overflow-hidden border-b border-white/8 py-28 lg:py-40">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center"
          >
            <div className="bg-mm-brand-1/15 absolute size-96 rounded-full blur-3xl" />
            <div className="animate-about-breathe-slow absolute aspect-square w-1/3 rounded-full border border-white/7" />
            <div className="animate-about-breathe-slow absolute aspect-square w-1/2 rounded-full border border-white/7 delay-1400" />
            <div className="animate-about-breathe-slow absolute aspect-square w-3/4 rounded-full border border-white/7 delay-2800" />
          </div>
          <Reveal
            soft
            className="leading-mm-hero tracking-mm-hero relative max-w-7xl text-center text-5xl sm:text-7xl lg:text-8xl xl:text-9xl"
          >
            The talent has always been world class.{" "}
            <span className="brand-gradient">The infrastructure has not.</span>
          </Reveal>
        </section>

        {/* Our story — the copy scrolls past a pinned photo. */}
        <section
          className={cn(
            SECTION,
            "grid items-start gap-12 lg:grid-cols-5 lg:gap-20",
          )}
        >
          <div className="lg:col-span-3 lg:pb-16">
            <Reveal soft>
              <span className="route-kicker">Our story</span>
              <h2 className={H2}>
                The Story of Sound, Culture, and Connection
              </h2>
            </Reveal>
            <StoryCopy paragraphs={STORY} />
          </div>
          <div
            aria-hidden="true"
            className="relative min-h-105 overflow-hidden rounded-3xl border border-white/9 bg-white/3 lg:sticky lg:top-28 lg:col-span-2 lg:h-[calc(100svh-8rem)] lg:max-h-195 lg:min-h-150"
          >
            <Image
              src="/images/about/qawwali-night.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="animate-about-drift object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-b from-black/5 to-black/50" />
            <div className="animate-about-sweep absolute -inset-x-1/5 top-1/3 h-px -rotate-8 bg-linear-to-r from-transparent via-white/50 to-transparent" />
            <div className="animate-about-sweep absolute -inset-x-1/5 top-2/3 h-px rotate-12 bg-linear-to-r from-transparent via-white/50 to-transparent delay-2000" />
            <div className="animate-about-float from-mm-brand-1 to-mm-brand-2 shadow-mm-brand-1/30 absolute right-7 bottom-7 grid size-22 place-items-center rounded-full bg-linear-to-br shadow-2xl">
              <Logo className="w-3/5" />
            </div>
          </div>
        </section>

        {/* What we're building */}
        <section className={SECTION}>
          <Reveal soft className="max-w-5xl">
            <span className="route-kicker">What we&apos;re building</span>
            <h2 className={H2}>A Real Industry, Not a Workaround</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-20">
            <Reveal soft as="p" className={COPY}>
              Music Mandi connects artists and labels to release planning,
              global distribution, rights management, analytics, catalog
              operations, and a clear administrative workflow.
            </Reveal>
            <Reveal soft as="p" className={COPY}>
              The goal is not another upload form. It is a system that makes
              every release easier to manage from first submission to live DSP
              reporting.
            </Reveal>
          </div>

          {/* Two portraits joined by an "artist → rights → reach" line —
              side by side with the line beneath on phones. */}
          <Reveal
            soft
            aria-hidden="true"
            className="my-16 grid grid-cols-2 gap-3 md:flex md:items-center md:gap-7 lg:my-20"
          >
            <figure className="group relative h-85 overflow-hidden rounded-2xl border border-white/10 bg-white/3 shadow-2xl md:h-105 md:flex-1 md:translate-y-6 md:-rotate-1 md:rounded-3xl lg:h-120">
              <Image
                src="/images/about/artist-headphones.webp"
                alt=""
                fill
                sizes="(min-width: 768px) 40vw, 50vw"
                className="object-cover object-[65%_center] transition duration-700 group-hover:scale-105 group-hover:saturate-110"
              />
              <div className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-black/45" />
            </figure>
            <div className="relative order-last col-span-2 flex h-24 items-center justify-center gap-4 md:order-none md:h-auto md:w-56 md:flex-col md:self-stretch">
              <span className="via-mm-brand-1/60 absolute inset-x-8 top-1/2 h-px bg-linear-to-r from-transparent to-transparent md:inset-x-auto md:inset-y-12 md:left-1/2 md:h-auto md:w-px md:bg-linear-to-b" />
              <i className="animate-about-node bg-mm-ink relative size-11 rounded-full border border-white/14 md:size-18" />
              <i className="animate-about-node from-mm-brand-1/20 to-mm-brand-2/15 relative size-8 rounded-full border border-white/14 bg-linear-to-br delay-600 md:size-12" />
              <i className="animate-about-node bg-mm-tele-pink shadow-mm-brand-1/50 relative size-4 rounded-full shadow-lg delay-1100 md:size-5" />
              <span className="relative text-[9px] tracking-[0.16em] text-slate-400 md:rotate-180 md:[writing-mode:vertical-rl]">
                ARTIST → RIGHTS → REACH
              </span>
            </div>
            <figure className="group relative h-85 overflow-hidden rounded-2xl border border-white/10 bg-white/3 shadow-2xl md:h-105 md:flex-1 md:-translate-y-5 md:rotate-1 md:rounded-3xl lg:h-120">
              <Image
                src="/images/about/artist-guitar.webp"
                alt=""
                fill
                sizes="(min-width: 768px) 40vw, 50vw"
                className="object-cover object-[75%_center] transition duration-700 group-hover:scale-105 group-hover:saturate-110"
              />
              <div className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-black/45" />
            </figure>
          </Reveal>

          <div className="grid border-t border-l border-white/12 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(({ title, text }) => (
              <Reveal soft key={title}>
                <div className="group hover:border-mm-brand-1/35 relative flex h-full min-h-65 flex-col justify-end overflow-hidden border-r border-b border-white/12 bg-linear-to-b from-white/5 to-white/2 p-7 transition duration-300 hover:-translate-y-2">
                  <div className="bg-mm-brand-1/20 absolute -top-28 -right-24 size-56 rounded-full blur-2xl transition duration-500 group-hover:scale-140" />
                  <b className="relative mb-3.5 block text-2xl">{title}</b>
                  <p className="relative max-w-xs leading-relaxed text-slate-400">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Partners */}
        <section className={SECTION}>
          <Reveal soft className="max-w-4xl">
            <span className="route-kicker">Partners</span>
            <h2 className={H2}>Global Reach. National Scale.</h2>
          </Reveal>
          <div className="relative z-10 mt-11 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map(({ name, role, logo, width, height }) => (
              <Reveal soft key={name}>
                <div className="flex h-full min-h-48 flex-col justify-between gap-8 rounded-2xl border border-white/9 bg-white/4 p-7 transition duration-300 hover:-translate-y-2 hover:bg-white/6 sm:min-h-56">
                  <Image
                    src={logo}
                    alt=""
                    width={width}
                    height={height}
                    className="h-18 w-auto max-w-45 object-contain object-left"
                  />
                  <div>
                    <b className="block text-2xl">{name}</b>
                    <span className="mt-1.5 block text-xs text-slate-400">
                      {role}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div aria-hidden="true" className="relative -mt-8 h-30">
            <div className="animate-about-track via-mm-brand-1/70 absolute inset-x-1/10 top-1/2 h-px bg-linear-to-r from-transparent to-transparent" />
            {["", "delay-1700", "delay-3400"].map((delay) => (
              <i
                key={delay}
                className={cn(
                  "animate-about-travel bg-mm-tele-pink shadow-mm-brand-1/70 absolute top-1/2 -mt-1.25 size-2.5 rounded-full shadow-lg",
                  delay,
                )}
              />
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
