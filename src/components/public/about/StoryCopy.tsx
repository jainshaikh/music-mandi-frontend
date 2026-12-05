"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type StoryParagraph = {
  text: string;
  // Pull quotes are set large; `gradient` gives one the brand gradient.
  pull?: boolean;
  gradient?: boolean;
};

// The story reads one paragraph at a time: whichever paragraph is crossing
// the band just above the middle of the screen is lit, the rest are dimmed
// and nudged aside.
//
// RES-04: the dimmed paragraphs stay readable (no blur; 60% opacity, 6:1 or
// better, and 75% for the gradient pull quote, whose pink end needs it to
// keep 3:1) and the 12px nudge stays inside the page gutter, so no line
// starts off-screen. Nothing is dimmed until the observer has picked a paragraph,
// so without JavaScript the whole story is at full strength.
export default function StoryCopy({
  paragraphs,
}: {
  paragraphs: StoryParagraph[];
}) {
  const [active, setActive] = useState(-1);
  const refs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(
              refs.current.indexOf(entry.target as HTMLParagraphElement),
            );
        }),
      { rootMargin: "-30% 0px -48% 0px", threshold: 0.05 },
    );
    refs.current.forEach((p) => p && observer.observe(p));
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {paragraphs.map(({ text, pull, gradient }, i) => (
        <p
          key={text}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={cn(
            "transition-[opacity,translate] duration-500",
            active === -1 || i === active
              ? "opacity-100"
              : cn("-translate-x-3", gradient ? "opacity-75" : "opacity-60"),
            pull
              ? "my-12 text-4xl leading-none tracking-tight text-white lg:my-20 lg:text-6xl"
              : "mb-8 text-lg leading-relaxed text-slate-200 lg:text-2xl",
            gradient && "brand-gradient",
          )}
        >
          {text}
        </p>
      ))}
    </div>
  );
}
