"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import RequiredMark from "@/components/public/RequiredMark";
import type { SpotifySearchArtist } from "@/app/api/integrations/spotify-search/route";
import styles from "./ArtistNameSearchField.module.css";

type Props = {
  value: string;
  onValueChange: (value: string) => void;
  onSelectArtist: (artist: SpotifySearchArtist) => void;
};

const LIST_ID = "artistName-listbox";
const optionId = (i: number) => `artistName-option-${i}`;

// Type-ahead over the Spotify artist search API (an interim, frontend-hosted
// route — see docs/DECISIONS.md DEC-018). Selecting a result fills in the
// canonical name + Spotify link; typing without selecting anything is just
// as valid a submission — not every artist has to be on Spotify.
//
// Keyboard and screen readers (A11Y-17) follow the APG list-autocomplete
// combobox: the input owns a listbox of results, Up/Down move the active
// option (drawn with the hover style), Enter picks it and Escape closes the
// list. A visually hidden status reports the number of matches, no matches,
// or that the search is unavailable; the field works as plain text either way.
export default function ArtistNameSearchField({
  value,
  onValueChange,
  onSelectArtist,
}: Props) {
  const [results, setResults] = useState<SpotifySearchArtist[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [status, setStatus] = useState("");
  // The name last picked from the list: no search runs for it.
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  // The list floats over the Phone/Genre fields below, so it must only be
  // open while this input has focus — otherwise a click meant for those
  // fields lands on an artist and silently fills in the Spotify link.

  useEffect(() => {
    const q = value.trim();
    if (q.length < 2 || q === selectedName) return;

    // Each new value aborts the previous lookup, so an older, slower response
    // can never replace the results for what is typed now.
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/integrations/spotify-search?q=${encodeURIComponent(q)}&limit=6`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        const artists: SpotifySearchArtist[] = data.artists ?? [];
        setResults(artists);
        setActiveIndex(-1);
        const focused = document.activeElement === inputRef.current;
        if (focused) setOpen(true);
        if (focused)
          setStatus(
            artists.length > 0
              ? `${artists.length} matching ${artists.length === 1 ? "artist" : "artists"} on Spotify. Use the up and down arrow keys to choose one.`
              : "No matching artists on Spotify. You can keep the name as typed.",
          );
      } catch {
        // Search is a convenience on top of a free-text field, not a
        // requirement — a failed lookup just leaves the list empty.
        if (controller.signal.aborted) return;
        setResults([]);
        if (document.activeElement === inputRef.current)
          setStatus(
            "Spotify search isn't available right now. You can keep the name as typed.",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, selectedName]);

  const query = value.trim();
  const showDropdown =
    query.length >= 2 && open && (loading || results.length > 0);
  const listShown = showDropdown && !loading;

  const select = (artist: SpotifySearchArtist) => {
    setSelectedName(artist.name);
    onValueChange(artist.name);
    onSelectArtist(artist);
    setOpen(false);
    setActiveIndex(-1);
    setStatus(
      artist.externalUrl
        ? `${artist.name} selected. Spotify link filled in.`
        : `${artist.name} selected.`,
    );
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const count = results.length;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (count === 0 || query.length < 2) return;
      e.preventDefault();
      if (!open) setOpen(true);
      setActiveIndex((i) =>
        e.key === "ArrowDown"
          ? i >= count - 1
            ? 0
            : i + 1
          : i <= 0
            ? count - 1
            : i - 1,
      );
    } else if (e.key === "Enter") {
      // Only an active option is picked; otherwise Enter submits as before.
      if (listShown && activeIndex >= 0) {
        e.preventDefault();
        select(results[activeIndex]);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
        setActiveIndex(-1);
      }
    }
  };

  // Keep the active option in view inside the scrolling list.
  useEffect(() => {
    if (activeIndex < 0) return;
    document
      .getElementById(optionId(activeIndex))
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div className={cn("field", styles["artist-search-field"])}>
      <label htmlFor="artistName">
        Artist or band name
        <RequiredMark />
      </label>
      <input
        id="artistName"
        name="artistName"
        value={value}
        placeholder="e.g. Young Stunners"
        autoComplete="off"
        required
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={listShown}
        aria-controls={LIST_ID}
        aria-activedescendant={
          listShown && activeIndex >= 0 ? optionId(activeIndex) : undefined
        }
        aria-describedby="artistName-helper"
        onChange={(e) => {
          onValueChange(e.target.value);
          setActiveIndex(-1);
        }}
        onFocus={() => {
          if (results.length > 0 && query !== selectedName) setOpen(true);
        }}
        onBlur={() => {
          setOpen(false);
          setActiveIndex(-1);
        }}
        onKeyDown={onKeyDown}
        ref={inputRef}
      />
      {showDropdown ? (
        loading ? (
          <ul className={styles["artist-search-results"]} aria-hidden="true">
            <li className={styles["artist-search-status"]}>
              Searching Spotify&hellip;
            </li>
          </ul>
        ) : (
          <ul
            className={styles["artist-search-results"]}
            id={LIST_ID}
            role="listbox"
            aria-label="Spotify artists"
          >
            {results.map((artist, i) => (
              <li key={artist.id} role="presentation">
                <button
                  type="button"
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === activeIndex}
                  tabIndex={-1}
                  // Keeps focus in the input, so its onBlur doesn't close
                  // the list before this click registers.
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => select(artist)}
                >
                  {artist.image ? (
                    // eslint-disable-next-line @next/next/no-img-element -- external Spotify CDN thumbnail, not worth whitelisting in next.config for a decorative dropdown icon
                    <img src={artist.image} alt="" />
                  ) : (
                    <span
                      className={styles["artist-search-avatar-fallback"]}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    <b>{artist.name}</b>
                    {artist.genres.length > 0 ? (
                      <small>{artist.genres.slice(0, 2).join(", ")}</small>
                    ) : null}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )
      ) : null}
      <span className="sr-only" role="status" aria-live="polite">
        {status}
      </span>
      <span className="helper" id="artistName-helper">
        Search finds your Spotify profile automatically. Can&apos;t find
        yourself? Just type your name — that&apos;s fine too.
      </span>
      <span className="error" id="artistName-error">
        Check this field.
      </span>
    </div>
  );
}
