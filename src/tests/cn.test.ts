import { describe, expect, it } from "vitest";
import { compileToTables } from "cn/compiler";
import {
  createCn as createRuntimeCn,
  defaultConfig,
  mergeConfigs,
} from "cn/config";
import cnConfig from "@/lib/cn.config.mjs";
import tables from "@/lib/cn-tables";
import { cn } from "@/lib/utils";

describe("precompiled cn tables", () => {
  it("match src/lib/cn.config.mjs (run `pnpm cn:tables` after editing it)", () => {
    expect(tables).toEqual(
      compileToTables(mergeConfigs(defaultConfig(), cnConfig)).tables,
    );
  });

  it("merge exactly like the config compiled at runtime", () => {
    const runtimeCn = createRuntimeCn(cnConfig);
    for (const input of [
      "text-mm-11 font-bold text-white",
      "leading-mm-hero tracking-mm-hero text-5xl",
      "rounded-full rounded-mm-pill w-2 w-7",
      "bg-mm-grid bg-mm-ink shadow-mm-cta shadow-mm-brand-1/40",
    ]) {
      expect(cn(input)).toBe(runtimeCn(input));
    }
  });
});

// Regression coverage for CQ-01 (docs/FRONTEND_AUDIT.md): the project's own
// `mm-*` theme tokens must merge only with utilities of their own kind.
describe("cn() with the public site's custom tokens", () => {
  it("keeps the announcement bar's authored size next to its text colour (VIS-01)", () => {
    expect(cn("text-mm-11 font-bold text-white")).toBe(
      "text-mm-11 font-bold text-white",
    );
    const bar = cn(
      "bg-linear-to-r from-mm-brand-1 via-mm-brand-2 to-mm-brand-3 text-mm-11 font-bold text-white ease-mm",
      "max-mm-sm:text-mm-9 max-mm-sm:leading-mm-tight",
    ).split(" ");
    expect(bar).toEqual(
      expect.arrayContaining([
        "text-mm-11",
        "text-white",
        "max-mm-sm:text-mm-9",
        "max-mm-sm:leading-mm-tight",
      ]),
    );
  });

  it.each([
    "text-mm-8",
    "text-mm-9",
    "text-mm-11",
    "text-mm-17",
    "text-mm-mobile-link",
    "text-mm-hero",
    "text-mm-hero-mobile",
    "text-mm-final",
  ])("treats %s as a font size, not a colour", (size) => {
    expect(cn(size, "text-white")).toBe(`${size} text-white`);
    expect(cn("text-mm-paper", size)).toBe(`text-mm-paper ${size}`);
    // Sizes still replace sizes, in either direction.
    expect(cn(size, "text-sm")).toBe("text-sm");
    expect(cn("text-sm", size)).toBe(size);
  });

  it("keeps colour tokens merging as colours", () => {
    expect(cn("text-mm-paper", "text-white")).toBe("text-white");
    expect(cn("text-mm-tele-pink", "text-mm-paper")).toBe("text-mm-paper");
    expect(cn("bg-mm-ink", "bg-black")).toBe("bg-black");
    expect(cn("bg-mm-ink/50", "bg-mm-ink/0")).toBe("bg-mm-ink/0");
    expect(cn("from-mm-brand-1", "from-mm-ink")).toBe("from-mm-ink");
    // Button Ink (A11Y-02/03): a colour, so it keeps the bar's 11px size.
    expect(cn("text-mm-11 font-bold text-mm-button-ink")).toBe(
      "text-mm-11 font-bold text-mm-button-ink",
    );
    expect(cn("text-white", "text-mm-button-ink")).toBe("text-mm-button-ink");
  });

  it("treats the custom background images as images, not colours", () => {
    for (const image of ["bg-mm-grid", "bg-mm-hero-shade", "bg-mm-record"]) {
      expect(cn(image, "bg-mm-ink")).toBe(`${image} bg-mm-ink`);
      expect(cn("bg-black", image)).toBe(`bg-black ${image}`);
      expect(cn(image, "bg-linear-to-r")).toBe("bg-linear-to-r");
    }
  });

  it("treats shadow-mm-cta as a shadow, not a shadow colour", () => {
    expect(cn("shadow-mm-cta", "shadow-mm-brand-1/40")).toBe(
      "shadow-mm-cta shadow-mm-brand-1/40",
    );
    expect(cn("shadow-mm-cta", "shadow-lg")).toBe("shadow-lg");
    expect(cn("shadow-lg", "shadow-mm-cta")).toBe("shadow-mm-cta");
  });

  it("treats text-shadow-mm-hero as a text shadow, not a text-shadow colour", () => {
    expect(cn("text-shadow-mm-hero", "text-shadow-black")).toBe(
      "text-shadow-mm-hero text-shadow-black",
    );
    expect(cn("text-shadow-mm-hero", "text-shadow-lg")).toBe("text-shadow-lg");
    expect(cn("text-shadow-mm-hero", "text-white")).toBe(
      "text-shadow-mm-hero text-white",
    );
  });

  it("resolves tracking, radius, blur, easing and aspect tokens against their own kind", () => {
    expect(cn("tracking-tight", "tracking-mm-hero")).toBe("tracking-mm-hero");
    expect(cn("tracking-mm-wide", "text-mm-11")).toBe(
      "tracking-mm-wide text-mm-11",
    );
    expect(cn("rounded-full", "rounded-mm-pill")).toBe("rounded-mm-pill");
    expect(cn("backdrop-blur-sm", "backdrop-blur-mm-nav")).toBe(
      "backdrop-blur-mm-nav",
    );
    expect(cn("ease-out", "ease-mm")).toBe("ease-mm");
    expect(cn("aspect-video", "aspect-mm-tele-video")).toBe(
      "aspect-mm-tele-video",
    );
  });

  it("keeps an explicit leading-mm-* when a size follows it (About hero)", () => {
    const hero =
      "leading-mm-hero tracking-mm-hero relative max-w-7xl text-center text-5xl sm:text-7xl lg:text-8xl xl:text-9xl";
    expect(cn(hero)).toBe(hero);
  });

  it("passes unregistered tokens (spacing, z, grid, transition, size) through untouched", () => {
    const chrome =
      "px-mm-gutter top-mm-chrome-top z-mm-nav grid-cols-mm-nav transition-mm-nav size-mm-orbit-core -translate-y-mm-menu-hide";
    expect(cn(chrome)).toBe(chrome);
  });

  it("still applies the intended state overrides", () => {
    // HeroCarousel dot: the active dot widens and becomes the gradient pill.
    const dot = cn(
      "bg-mm-dot h-2 w-2 rounded-full border-0 p-0 text-white",
      "rounded-mm-pill from-mm-brand-1 to-mm-brand-2 w-7 bg-linear-to-r",
    ).split(" ");
    expect(dot).toEqual(
      expect.arrayContaining(["w-7", "rounded-mm-pill", "bg-mm-dot"]),
    );
    expect(dot).not.toContain("w-2");
    expect(dot).not.toContain("rounded-full");

    // SystemsCarousel card: the active card drops its resting scale and opacity.
    const card = cn(
      "scale-95 rounded-2xl bg-slate-900 opacity-50",
      "from-mm-brand-1 to-mm-brand-2 scale-100 bg-linear-to-br opacity-100",
    ).split(" ");
    expect(card).toEqual(
      expect.arrayContaining(["scale-100", "opacity-100", "bg-slate-900"]),
    );
    expect(card).not.toContain("scale-95");
    expect(card).not.toContain("opacity-50");
  });

  it("keeps standard tailwind-merge and clsx behaviour", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-sm text-white", "text-lg")).toBe("text-white text-lg");
    expect(cn("a", false, undefined, null, { c: true, d: false })).toBe("a c");
  });
});
