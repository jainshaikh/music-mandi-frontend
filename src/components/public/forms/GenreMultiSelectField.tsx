"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";
import RequiredMark from "@/components/public/RequiredMark";
import styles from "./GenreMultiSelectField.module.css";

interface GenreMultiSelectFieldProps {
  label: string;
  name: string;

  /**
   * Genres always shown before the user searches.
   *
   * Example:
   * ["pop", "hip-hop", "rock"]
   */
  commonOptions?: string[];

  /**
   * Genres returned by the selected Spotify artist.
   */
  recommendedOptions?: string[];

  /**
   * Currently selected genre values.
   */
  value: string[];

  /**
   * Called whenever genres are selected/removed.
   */
  onChange: (genres: string[]) => void;

  required?: boolean;
  error?: string;
  invalid?: boolean;
}

const GENRE_LABELS: Record<string, string> = {
  "r-n-b": "R&B",
  "hip-hop": "Hip-Hop",
  edm: "EDM",
  "drum-and-bass": "Drum & Bass",
  "rock-n-roll": "Rock & Roll",
};

function normalizeGenre(value: string) {
  return value.trim().toLowerCase();
}

function formatGenreName(value: string) {
  const normalized = normalizeGenre(value);

  if (GENRE_LABELS[normalized]) {
    return GENRE_LABELS[normalized];
  }

  return normalized
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      if (word.length <= 3 && word === word.toUpperCase()) {
        return word;
      }

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function uniqueGenres(genres: string[]) {
  const values = new Map<string, string>();

  for (const genre of genres) {
    const normalized = normalizeGenre(genre);

    if (!normalized) continue;

    if (!values.has(normalized)) {
      values.set(normalized, normalized);
    }
  }

  return Array.from(values.values());
}

// Keyboard and screen readers (A11Y-18): the search is a combobox that owns
// a listbox of matches (Up/Down move the active option, drawn with the hover
// style; Enter adds it and never submits the form; Escape closes). Selected
// genres are a labelled list of removable badges. Adding or removing a genre
// unmounts the control that was used, so focus moves to its neighbour, or
// back to the search; a visually hidden status says what changed.
export default function GenreMultiSelectField({
  label,
  name,
  commonOptions = [],
  recommendedOptions = [],
  value,
  onChange,
  required = false,
  error = "Choose at least one genre.",
  invalid = false,
}: GenreMultiSelectFieldProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState("");
  const [spotifyGenres, setSpotifyGenres] = useState<string[]>([]);
  const [genresLoaded, setGenresLoaded] = useState(false);
  const [genresLoading, setGenresLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [status, setStatus] = useState("");
  // Selector (inside this field) to focus once an add/remove has rendered;
  // "input" means the search box.
  const pendingFocusRef = useRef<string | null>(null);

  const inputId = `${name}-search`;
  const listId = `${name}-listbox`;
  const optionId = (i: number) => `${name}-option-${i}`;

  const selected = useMemo(() => uniqueGenres(value), [value]);

  const recommended = useMemo(
    () => uniqueGenres(recommendedOptions),
    [recommendedOptions],
  );

  const common = useMemo(() => uniqueGenres(commonOptions), [commonOptions]);

  const allGenres = useMemo(
    () => uniqueGenres([...recommended, ...common, ...spotifyGenres]),
    [recommended, common, spotifyGenres],
  );

  const loadGenres = async () => {
    if (genresLoaded || genresLoading) {
      return;
    }

    setGenresLoading(true);

    try {
      const response = await fetch("/api/integrations/spotify-genres");

      if (!response.ok) {
        throw new Error(`Genre request failed (${response.status})`);
      }

      const data = (await response.json()) as {
        genres?: string[];
      };

      setSpotifyGenres(uniqueGenres(data.genres ?? []));
    } catch (error) {
      console.error("Unable to load Spotify genres:", error);
    } finally {
      setGenresLoaded(true);
      setGenresLoading(false);
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (wrapperRef.current && !wrapperRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // After an add or remove, put focus where pendingFocusRef points.
  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) return;
    pendingFocusRef.current = null;
    const el =
      target === "input"
        ? null
        : wrapperRef.current?.querySelector<HTMLElement>(target);
    (el ?? inputRef.current)?.focus();
  }, [selected]);

  const countLabel = (n: number) =>
    `${n} ${n === 1 ? "genre" : "genres"} selected.`;

  const addGenre = (genre: string, focusAfter?: string) => {
    const normalized = normalizeGenre(genre);

    if (!normalized || selected.includes(normalized)) {
      setQuery("");
      return;
    }

    if (focusAfter) pendingFocusRef.current = focusAfter;
    onChange([...selected, normalized]);
    setQuery("");
    setIsOpen(true);
    setActiveIndex(-1);
    setStatus(
      `${formatGenreName(normalized)} added. ${countLabel(selected.length + 1)}`,
    );
  };

  const removeGenre = (genre: string) => {
    const at = selected.indexOf(genre);
    const neighbour = selected[at + 1] ?? selected[at - 1];
    pendingFocusRef.current = neighbour
      ? `[data-remove-genre="${CSS.escape(neighbour)}"]`
      : "input";
    onChange(selected.filter((selectedGenre) => selectedGenre !== genre));
    setStatus(
      `${formatGenreName(genre)} removed. ${countLabel(selected.length - 1)}`,
    );
  };

  // A suggestion chip disappears once picked: focus its neighbour in the
  // same group, or the search box when the group is empty.
  const addFromChip = (genre: string, group: string, list: string[]) => {
    const at = list.indexOf(genre);
    const neighbour = list[at + 1] ?? list[at - 1];
    addGenre(
      genre,
      neighbour
        ? `[data-add-genre="${CSS.escape(`${group}:${neighbour}`)}"]`
        : "input",
    );
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const normalizedQuery = normalizeGenre(query);

  const searchResults = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }

    return allGenres
      .filter((genre) => !selected.includes(genre))
      .filter((genre) => {
        const genreValue = normalizeGenre(genre);
        const genreLabel = formatGenreName(genre).toLowerCase();

        return (
          genreValue.includes(normalizedQuery) ||
          genreLabel.includes(normalizedQuery)
        );
      })
      .sort((a, b) => {
        const aValue = normalizeGenre(a);
        const bValue = normalizeGenre(b);

        const aLabel = formatGenreName(a).toLowerCase();
        const bLabel = formatGenreName(b).toLowerCase();

        const aStarts =
          aValue.startsWith(normalizedQuery) ||
          aLabel.startsWith(normalizedQuery);

        const bStarts =
          bValue.startsWith(normalizedQuery) ||
          bLabel.startsWith(normalizedQuery);

        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;

        return aLabel.localeCompare(bLabel);
      })
      .slice(0, 12);
  }, [allGenres, normalizedQuery, selected]);

  const visibleRecommended = recommended.filter(
    (genre) => !selected.includes(genre),
  );

  const visibleCommon = common.filter((genre) => !selected.includes(genre));

  const showSearchResults = isOpen && normalizedQuery.length > 0;
  const listShown = showSearchResults && searchResults.length > 0;

  const showSuggestions =
    !normalizedQuery &&
    (visibleRecommended.length > 0 || visibleCommon.length > 0);

  // Say how many genres match, once typing pauses.
  const resultCount = searchResults.length;
  useEffect(() => {
    if (!showSearchResults) return;
    const timer = setTimeout(() => {
      setStatus(
        resultCount > 0
          ? `${resultCount} ${resultCount === 1 ? "genre" : "genres"} found. Use the up and down arrow keys to choose one.`
          : "No matching genres found.",
      );
    }, 450);
    return () => clearTimeout(timer);
  }, [normalizedQuery, showSearchResults, resultCount]);

  const onSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const count = searchResults.length;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!normalizedQuery || count === 0) return;
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((i) =>
        event.key === "ArrowDown"
          ? i >= count - 1
            ? 0
            : i + 1
          : i <= 0
            ? count - 1
            : i - 1,
      );
    } else if (event.key === "Enter") {
      // Enter here picks a genre; it never submits the whole form.
      event.preventDefault();
      if (listShown && activeIndex >= 0 && searchResults[activeIndex]) {
        addGenre(searchResults[activeIndex]);
      }
    } else if (event.key === "Escape") {
      if (showSearchResults) {
        event.preventDefault();
        setIsOpen(false);
        setActiveIndex(-1);
      } else if (query) {
        event.preventDefault();
        setQuery("");
      }
    }
  };

  useEffect(() => {
    if (activeIndex < 0) return;
    document
      .getElementById(`${name}-option-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, name]);

  const chip = (genre: string, group: string, list: string[]) => (
    <button
      key={genre}
      type="button"
      className={styles.genreOption}
      data-add-genre={`${group}:${genre}`}
      onClick={() => addFromChip(genre, group, list)}
    >
      <span className={styles.addIcon} aria-hidden="true">
        +
      </span>
      {formatGenreName(genre)}
    </button>
  );

  return (
    <div ref={wrapperRef} className={cn("field full", invalid && "invalid")}>
      <label htmlFor={inputId}>
        {label}
        {required ? <RequiredMark /> : null}
      </label>

      {/*
        These hidden inputs ensure FormData contains:

        genre=pop
        genre=rock
        genre=indie
      */}
      {selected.map((genre) => (
        <input key={genre} type="hidden" name={name} value={genre} />
      ))}

      <div className={styles.searchWrapper}>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          className={cn(
            styles.searchInput,
            genresLoading && styles.searchInputLoading,
          )}
          value={query}
          autoComplete="off"
          placeholder="Search genres…"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={listShown}
          aria-controls={listId}
          aria-activedescendant={
            listShown && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
          aria-required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={
            invalid ? `${name}-error ${name}-helper` : `${name}-helper`
          }
          onFocus={() => {
            setIsOpen(true);
            void loadGenres();
          }}
          // Leaving the search closes the dropdown, so it can't cover the
          // selected badges or the next field that Tab moves to. (Options
          // never take focus; a click on one keeps focus here.)
          onBlur={() => {
            setIsOpen(false);
            setActiveIndex(-1);
          }}
          onChange={handleInputChange}
          onKeyDown={onSearchKeyDown}
        />

        {genresLoading ? (
          <span className={styles.loading}>Loading...</span>
        ) : null}

        {showSearchResults ? (
          listShown ? (
            <div
              className={styles.dropdown}
              id={listId}
              role="listbox"
              aria-label="Genre suggestions"
            >
              {searchResults.map((genre, i) => (
                <button
                  key={genre}
                  type="button"
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === activeIndex}
                  tabIndex={-1}
                  className={styles.dropdownOption}
                  onMouseDown={(event) => {
                    // Prevent the text field losing focus
                    // before the click can run.
                    event.preventDefault();
                  }}
                  onClick={() => addGenre(genre)}
                >
                  {formatGenreName(genre)}
                </button>
              ))}
            </div>
          ) : (
            <div className={styles.dropdown}>
              <div className={styles.empty}>No matching genres found.</div>
            </div>
          )
        ) : null}
      </div>

      {selected.length > 0 ? (
        <div
          className={styles.selectedGenres}
          role="list"
          aria-label="Selected genres"
        >
          {selected.map((genre) => (
            <span key={genre} className={styles.selectedGenre} role="listitem">
              {formatGenreName(genre)}
              <button
                type="button"
                className={styles.removeButton}
                data-remove-genre={genre}
                onClick={() => removeGenre(genre)}
                aria-label={`Remove ${formatGenreName(genre)}`}
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      ) : null}

      {showSuggestions ? (
        <div className={styles.suggestions}>
          {visibleRecommended.length > 0 ? (
            <div
              className={styles.section}
              role="group"
              aria-labelledby={`${name}-suggested`}
            >
              <span className={styles.sectionLabel} id={`${name}-suggested`}>
                Suggested from Spotify
              </span>

              <div className={styles.genreOptions}>
                {visibleRecommended
                  .slice(0, 8)
                  .map((genre, _, list) => chip(genre, "suggested", list))}
              </div>
            </div>
          ) : null}

          {visibleCommon.length > 0 ? (
            <div
              className={styles.section}
              role="group"
              aria-labelledby={`${name}-popular`}
            >
              <span className={styles.sectionLabel} id={`${name}-popular`}>
                Popular genres
              </span>

              <div className={styles.genreOptions}>
                {visibleCommon.map((genre) =>
                  chip(genre, "popular", visibleCommon),
                )}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      <span className="sr-only" role="status" aria-live="polite">
        {status}
      </span>

      <span className="helper" id={`${name}-helper`}>
        Choose one or more genres. Start typing to search more.
      </span>

      <span className="error" id={`${name}-error`}>
        {error}
      </span>
    </div>
  );
}
