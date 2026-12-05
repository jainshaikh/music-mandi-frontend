"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// The mobile menu and its toggle exist below this width (`max-mm-md:`).
const DESKTOP = "(min-width: 950px)";

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navCompact, setNavCompact] = useState(false);
  // Whether a bright band (marked `data-nav-bright`) is under the nav, for
  // the page it was measured on.
  const [bright, setBright] = useState({ path: "", on: false });
  const compactSentinelRef = useRef<HTMLDivElement | null>(null);
  const hambRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);
  const escapeCloseRef = useRef(false);

  // Any route change closes the menu, including back/forward while it's open.
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    if (mobileOpen) setMobileOpen(false);
  }

  // Nav compact state past 80px scroll. Watches a 1px marker at 80px instead
  // of reading `scrollY` on every scroll event, which forced a synchronous
  // layout each time and was the single biggest scroll cost (QA BUG-03).
  useEffect(() => {
    const sentinel = compactSentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) =>
      setNavCompact(!entry.isIntersecting),
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // White 9px links on the transparent compact nav fall to 1.9–3.1:1 over
  // the yellow Tamasha band and the bright closing gradient. While one of
  // those is under the nav, the nav keeps its own resting tint instead
  // (VIS-05). Same observer pattern as the sentinel; the watched strip is the
  // top of the window down to the nav's tallest bottom edge (the shared page
  // offset), so it is rebuilt when the window height changes.
  const overBright = bright.path === pathname && bright.on;
  useEffect(() => {
    const bands = document.querySelectorAll("[data-nav-bright]");
    if (!bands.length) return;
    const under = new Set<Element>();
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      under.clear();
      const strip =
        parseFloat(
          getComputedStyle(document.body).getPropertyValue("--mm-page-top"),
        ) || 106;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) under.add(entry.target);
            else under.delete(entry.target);
          }
          const on = under.size > 0;
          setBright((prev) =>
            prev.path === pathname && prev.on === on
              ? prev
              : { path: pathname, on },
          );
        },
        { rootMargin: `0px 0px ${Math.min(0, strip - innerHeight)}px 0px` },
      );
      bands.forEach((band) => observer?.observe(band));
    };
    watch();
    window.addEventListener("resize", watch);
    return () => {
      window.removeEventListener("resize", watch);
      observer?.disconnect();
    };
  }, [pathname]);

  // While open: lock page scroll and make everything behind the full-screen
  // menu inert, so Tab, clicks and screen readers stay in the menu (A11Y-04).
  // Each element's previous `inert` is restored on close (the dismissed
  // announcement bar stays inert).
  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileOpen);
    if (!mobileOpen) return;
    const behind = [
      document.querySelector("main"),
      document.querySelector("footer"),
      document.querySelector("#announcement"),
      // The "Skip to content" link sits outside all three (A11Y-25).
      document.querySelector(".skip-link"),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);
    const wasInert = behind.map((el) => el.inert);
    for (const el of behind) el.inert = true;
    return () => {
      behind.forEach((el, i) => (el.inert = wasInert[i]));
      document.body.classList.remove("menu-open");
    };
  }, [mobileOpen]);

  // Focus: into the menu on open. On close, back to the toggle — always after
  // Escape, otherwise only if focus was in the menu (or the logo, when the
  // toggle has just gone at desktop width).
  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      // Focus the first link once the menu is visible. Its `visibility`
      // normally switches instantly, but the site-wide reduced-motion rule
      // turns that into a 0.01ms transition, and a link that is still hidden
      // can't take focus — so wait for exactly that transition, if any.
      const menu = menuRef.current;
      let cancelled = false;
      const visibilityDone = (menu?.getAnimations() ?? [])
        .filter(
          (a) =>
            a instanceof CSSTransition && a.transitionProperty === "visibility",
        )
        .map((a) => a.finished);
      Promise.all(visibilityDone).then(
        () => {
          if (!cancelled)
            menu
              ?.querySelector<HTMLElement>("a")
              ?.focus({ preventScroll: true });
        },
        () => {},
      );
      return () => {
        cancelled = true;
      };
    }
    if (!wasOpenRef.current) return;
    wasOpenRef.current = false;
    const viaEscape = escapeCloseRef.current;
    escapeCloseRef.current = false;
    const active = document.activeElement;
    if (
      !viaEscape &&
      active &&
      active !== document.body &&
      !menuRef.current?.contains(active)
    )
      return;
    const hamb = hambRef.current;
    const target =
      hamb && getComputedStyle(hamb).display !== "none"
        ? hamb
        : logoRef.current;
    target?.focus({ preventScroll: true });
  }, [mobileOpen]);

  // Escape closes the menu.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        escapeCloseRef.current = true;
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Crossing into desktop width (resize or rotation) closes the menu, so the
  // scroll lock never outlives a menu that CSS has already hidden (RES-07).
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    const onChange = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav
        id="nav"
        aria-label="Primary"
        className={cn(
          "mm-nav z-mm-nav tracking-mm-wide backdrop-blur-mm-nav transition-mm-nav fixed inset-x-0 grid items-center border-b border-white/10 text-xs text-white uppercase mix-blend-normal",
          "grid-cols-mm-nav max-mm-lg:grid-cols-mm-nav-tight max-mm-md:grid-cols-mm-nav-compact",
          "top-mm-chrome-top px-mm-gutter max-mm-sm:top-mm-chrome-top-sm max-mm-sm:py-2.5",
          navCompact ? "py-2.5" : "py-3.5",
          navCompact && !overBright ? "bg-mm-ink/0" : "bg-mm-ink/50",
        )}
      >
        {/* justify-self-start: the link hugs the logo and name instead of
            filling its grid column, so blank nav space isn't a home link
            and the menu button's tap area has nothing under it (RES-09). */}
        <Link
          ref={logoRef}
          className="max-mm-sm:gap-2 flex items-center gap-2.5 justify-self-start whitespace-nowrap normal-case no-underline"
          href="/"
          // Still clickable over the open menu, but Tab stays on the toggle
          // and the menu links while it's open.
          tabIndex={mobileOpen ? -1 : undefined}
        >
          <Image
            className="max-mm-md:size-mm-xl max-mm-sm:size-10 size-12 rounded-full object-contain"
            src="/images/music-mandi-logo.png"
            alt=""
            // The small logo instances (nav, footer, announcement) share one size, so a
            // page fetches one 128px image for all of them (PERF-04).
            width={64}
            height={51}
          />
          <span className="text-lg font-bold">Music Mandi</span>
        </Link>
        <div className="gap-mm-navlinks max-mm-lg:justify-center max-mm-lg:gap-2 max-mm-md:hidden flex items-center">
          <Link
            className="text-mm-9 max-mm-lg:text-mm-8 px-1 py-2.5 whitespace-nowrap no-underline"
            href="/tele-ads"
          >
            TELE ADs
          </Link>
          <Link
            className="text-mm-9 max-mm-lg:text-mm-8 px-1 py-2.5 whitespace-nowrap no-underline"
            href="/about"
          >
            About
          </Link>
          <Link
            className="text-mm-9 max-mm-lg:text-mm-8 px-1 py-2.5 whitespace-nowrap no-underline"
            href="/contact"
          >
            Contact Us
          </Link>
        </div>
        <div className="max-mm-lg:gap-mm-2xs max-mm-md:hidden flex items-center gap-2.5 justify-self-end whitespace-nowrap">
          <Link
            href="/artists/submit"
            className="btn light from-mm-brand-1! to-mm-brand-2! shadow-mm-cta max-mm-lg:px-3! max-mm-lg:py-2.5! text-mm-button-ink! border-0! bg-linear-to-r!"
          >
            Submit Music
          </Link>
        </div>
        {/* The ☰ stays 17×28; a transparent ::before widens the tap area to
            45×44 (RES-09). Nothing else sits on that side of the nav. */}
        <button
          ref={hambRef}
          className="max-mm-md:block relative hidden border-0 bg-transparent text-lg before:absolute before:-inset-x-3.5 before:-inset-y-2"
          id="hamb"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobileMenu"
        >
          &#9776;
        </button>
      </nav>
      <div
        ref={compactSentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-0 h-px w-px"
      />

      <nav
        id="mobileMenu"
        ref={menuRef}
        aria-label="Mobile"
        // Closed, it only fades out (visibility flips after the 0.72s slide),
        // so `inert` keeps the hidden overlay out of reach immediately.
        inert={!mobileOpen}
        data-lenis-prevent
        className={cn(
          "z-mm-menu bg-mm-ink px-mm-gutter pb-mm-gutter pt-mm-2xl text-mm-paper max-mm-md:flex max-mm-md:overflow-x-hidden max-mm-md:overflow-y-auto fixed inset-0 hidden h-dvh max-h-dvh flex-col overflow-hidden",
          mobileOpen
            ? "transition-mm-menu-open pointer-events-auto visible translate-y-0 opacity-100"
            : "-translate-y-mm-menu-hide transition-mm-menu-closed pointer-events-none invisible opacity-0",
        )}
      >
        <Link
          className="border-mm-hairline text-mm-mobile-link tracking-mm-menu border-b py-2.5 leading-none font-extrabold uppercase no-underline"
          href="/tele-ads"
          onClick={closeMobile}
        >
          TELE ADs
        </Link>
        <Link
          className="border-mm-hairline text-mm-mobile-link tracking-mm-menu border-b py-2.5 leading-none font-extrabold uppercase no-underline"
          href="/about"
          onClick={closeMobile}
        >
          About
        </Link>
        <Link
          className="border-mm-hairline text-mm-mobile-link tracking-mm-menu border-b py-2.5 leading-none font-extrabold uppercase no-underline"
          href="/contact"
          onClick={closeMobile}
        >
          Contact Us
        </Link>
        <Link
          href="/artists/submit"
          className="btn light mt-auto text-xs!"
          onClick={closeMobile}
        >
          Submit Music
        </Link>
      </nav>
    </>
  );
}
