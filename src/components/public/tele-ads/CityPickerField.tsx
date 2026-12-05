"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PAKISTAN_CITIES } from "@/lib/pakistanCities";
import styles from "./CityPickerField.module.css";

type Props = {
  value: string[];
  onChange: (cities: string[]) => void;
};

// Searchable, province-grouped city multi-select. Selected cities render as
// removable badges below — cities from different provinces can be mixed
// freely, since a real campaign might target e.g. Lahore + Karachi + Quetta.
export default function CityPickerField({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const keepClosedRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    // Escape closes the menu; if focus was on one of its checkboxes, it goes
    // back to the search so it isn't lost when the menu unmounts (A11Y-27).
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inMenu = !!menuRef.current?.contains(document.activeElement);
      setOpen(false);
      if (inMenu) {
        // Focus returns to the search without reopening the menu.
        keepClosedRef.current = true;
        inputRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleCity = (city: string) => {
    onChange(
      value.includes(city) ? value.filter((c) => c !== city) : [...value, city],
    );
  };

  // The badge's × unmounts with it: move focus to the next badge's ×, or
  // back to the search when it was the last one (A11Y-27).
  const removeCity = (city: string) => {
    const at = value.indexOf(city);
    const neighbour = value[at + 1] ?? value[at - 1];
    onChange(value.filter((c) => c !== city));
    requestAnimationFrame(() => {
      const next = neighbour
        ? rootRef.current?.querySelector<HTMLElement>(
            `[data-remove-city="${CSS.escape(neighbour)}"]`,
          )
        : null;
      (next ?? inputRef.current)?.focus();
    });
  };

  const q = query.trim().toLowerCase();
  const filteredGroups = PAKISTAN_CITIES.map((group) => ({
    region: group.region,
    cities: q
      ? group.cities.filter((c) => c.toLowerCase().includes(q))
      : group.cities,
  })).filter((group) => group.cities.length > 0);

  return (
    <div
      className={cn("seller-field", styles["city-picker-field"])}
      ref={rootRef}
      // Tabbing out of the field closes the menu, so it can't cover the next
      // field (A11Y-27).
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <label htmlFor="sellerCitySearch">Cities</label>
      <input
        id="sellerCitySearch"
        placeholder="Search a city…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => {
          if (keepClosedRef.current) keepClosedRef.current = false;
          else setOpen(true);
        }}
        autoComplete="off"
        ref={inputRef}
        // A search that opens a popup of city checkboxes (APG combobox with
        // a dialog popup), so its open/closed state is exposed (A11Y-27).
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? "sellerCityMenu" : undefined}
      />
      {open ? (
        <div
          className={styles["city-picker-menu"]}
          id="sellerCityMenu"
          ref={menuRef}
          role="dialog"
          aria-label="Cities"
        >
          {filteredGroups.length === 0 ? (
            <div className={styles["city-picker-empty"]}>
              No cities match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredGroups.map((group) => (
              <div
                className={styles["city-picker-group"]}
                key={group.region}
                role="group"
                aria-label={group.region}
              >
                <span
                  className={styles["city-picker-region"]}
                  aria-hidden="true"
                >
                  {group.region}
                </span>
                {group.cities.map((city) => (
                  <label className={styles["city-picker-option"]} key={city}>
                    <input
                      type="checkbox"
                      checked={value.includes(city)}
                      onChange={() => toggleCity(city)}
                    />
                    {city}
                  </label>
                ))}
              </div>
            ))
          )}
        </div>
      ) : null}
      {value.length > 0 ? (
        <div className={styles["city-picker-badges"]}>
          {value.map((city) => (
            <span className={styles["city-badge"]} key={city}>
              {city}
              <button
                type="button"
                aria-label={`Remove ${city}`}
                data-remove-city={city}
                onClick={() => removeCity(city)}
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      ) : (
        <span className="helper">
          Search and select any number of cities across provinces.
        </span>
      )}
    </div>
  );
}
