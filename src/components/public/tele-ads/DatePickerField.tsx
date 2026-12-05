"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import styles from "./DatePickerField.module.css";

type Props = {
  label: string;
  id: string;
  value: string; // yyyy-mm-dd
  onChange: (value: string) => void;
  min?: string; // yyyy-mm-dd
};

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = [
  ["S", "Sunday"],
  ["M", "Monday"],
  ["T", "Tuesday"],
  ["W", "Wednesday"],
  ["T", "Thursday"],
  ["F", "Friday"],
  ["S", "Saturday"],
];

function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISO(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y || 1970, (m || 1) - 1, d || 1);
}

function formatDisplay(value: string): string {
  if (!value) return "";
  return parseISO(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// "Saturday, 12 September 2026": a day's accessible name, so it is never
// announced as a bare number.
function formatFull(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

// Same day number in another month, clamped to that month's length.
function addMonths(date: Date, months: number): Date {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const last = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0,
  ).getDate();
  return new Date(
    target.getFullYear(),
    target.getMonth(),
    Math.min(date.getDate(), last),
  );
}

// Custom-styled calendar dropdown matching the seller builder's dark/pink
// theme — no Tailwind/shadcn dependency, since this project has neither and
// pulling either in just for a date field risks re-styling every other
// element site-wide.
//
// Accessibility (A11Y-19), following the APG date picker dialog: the trigger
// opens a dialog holding a calendar grid. Focus moves to the selected day;
// arrow keys, Home/End and PageUp/PageDown (Shift for a year) move it; Enter
// or Space picks it; Escape closes. Either way focus returns to the trigger,
// whose name then includes the new date. Days before `min` stay focusable
// (aria-disabled) so the arrow keys can pass them, but can't be picked.
export default function DatePickerField({
  label,
  id,
  value,
  onChange,
  min,
}: Props) {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(() =>
    (value ? parseISO(value) : new Date()).getFullYear(),
  );
  const [viewMonth, setViewMonth] = useState(() =>
    (value ? parseISO(value) : new Date()).getMonth(),
  );
  // The day that holds the grid's single Tab stop.
  const [focusDate, setFocusDate] = useState<Date>(() =>
    value ? parseISO(value) : new Date(),
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  // Set when focus should follow `focusDate` after the next render.
  const moveFocusRef = useRef(false);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inside = !!menuRef.current?.contains(document.activeElement);
      setOpen(false);
      if (inside) triggerRef.current?.focus();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Moves focus onto the grid's focused day once it is rendered.
  useEffect(() => {
    if (!open || !moveFocusRef.current) return;
    moveFocusRef.current = false;
    menuRef.current
      ?.querySelector<HTMLElement>(`[data-date="${toISO(focusDate)}"]`)
      ?.focus();
  });

  const showMonthOf = (date: Date) => {
    setViewYear(date.getFullYear());
    setViewMonth(date.getMonth());
  };

  const openCalendar = () => {
    const d = value ? parseISO(value) : new Date();
    showMonthOf(d);
    setFocusDate(d);
    moveFocusRef.current = true;
    setOpen(true);
  };

  // Month buttons keep their own focus; the grid's Tab stop moves to the
  // same day number in the new month.
  const shiftMonth = (months: number) => {
    const next = addMonths(
      new Date(viewYear, viewMonth, focusDate.getDate()),
      months,
    );
    showMonthOf(next);
    setFocusDate(next);
  };

  const minDate = min ? parseISO(min) : null;
  const isDisabled = (date: Date) => (minDate ? date < minDate : false);

  const selectDate = (date: Date) => {
    if (isDisabled(date)) return;
    onChange(toISO(date));
    close(true);
  };

  const moveFocus = (date: Date) => {
    setFocusDate(date);
    showMonthOf(date);
    moveFocusRef.current = true;
  };

  const onGridKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const d = focusDate;
    const next: Record<string, () => Date> = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => addDays(d, -d.getDay()),
      End: () => addDays(d, 6 - d.getDay()),
      PageUp: () => addMonths(d, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(d, e.shiftKey ? 12 : 1),
    };
    if (!next[e.key]) return;
    e.preventDefault();
    moveFocus(next[e.key]());
  };

  // Tab and Shift+Tab cycle within the dialog: month buttons and the day.
  const onDialogKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const stops = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>(
        'button:not([tabindex="-1"])',
      ),
    );
    if (stops.length === 0) return;
    const at = stops.indexOf(document.activeElement as HTMLElement);
    const to = e.shiftKey
      ? at <= 0
        ? stops.length - 1
        : at - 1
      : at === stops.length - 1
        ? 0
        : at + 1;
    e.preventDefault();
    stops[to].focus();
  };

  const selectedDate = value ? parseISO(value) : null;
  const today = new Date();

  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  const startWeekday = firstOfMonth.getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: startWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const focusInView =
    focusDate.getFullYear() === viewYear && focusDate.getMonth() === viewMonth;

  return (
    <div
      className={cn("seller-field", styles["date-picker-field"])}
      ref={rootRef}
    >
      <label htmlFor={id} id={`${id}-label`}>
        {label}
      </label>
      <button
        type="button"
        id={id}
        ref={triggerRef}
        className={styles["date-picker-trigger"]}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? `${id}-calendar` : undefined}
        onClick={() => (open ? close(false) : openCalendar())}
      >
        <span
          id={`${id}-value`}
          className={value ? undefined : styles.placeholder}
        >
          {value ? formatDisplay(value) : "Select date"}
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="5"
            width="18"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M3 9H21" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8 3V6M16 3V6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
      {open ? (
        <div
          id={`${id}-calendar`}
          ref={menuRef}
          className={styles["date-picker-menu"]}
          role="dialog"
          aria-modal="true"
          aria-label={`Choose ${label.toLowerCase()}`}
          onKeyDown={onDialogKeyDown}
        >
          <div className={styles["date-picker-nav"]}>
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
            >
              &larr;
            </button>
            <b id={`${id}-month`} aria-live="polite">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </b>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
            >
              &rarr;
            </button>
          </div>
          <div
            role="grid"
            aria-labelledby={`${id}-month`}
            onKeyDown={onGridKeyDown}
          >
            <div role="row" className={styles["date-picker-weekdays"]}>
              {WEEKDAYS.map(([short, full]) => (
                <span key={full} role="columnheader" aria-label={full}>
                  {short}
                </span>
              ))}
            </div>
            <div role="rowgroup" className={styles["date-picker-weeks"]}>
              {weeks.map((week, w) => (
                <div key={w} role="row" className={styles["date-picker-grid"]}>
                  {week.map((day, i) => {
                    if (day === null)
                      return <span key={`blank-${i}`} role="gridcell" />;
                    const cellDate = new Date(viewYear, viewMonth, day);
                    const disabled = isDisabled(cellDate);
                    const selected = selectedDate
                      ? isSameDay(cellDate, selectedDate)
                      : false;
                    const isToday = isSameDay(cellDate, today);
                    const tabStop = focusInView
                      ? isSameDay(cellDate, focusDate)
                      : day === 1;
                    return (
                      <span
                        key={day}
                        role="gridcell"
                        className={styles["date-picker-cell"]}
                      >
                        <button
                          type="button"
                          data-date={toISO(cellDate)}
                          tabIndex={tabStop ? 0 : -1}
                          aria-label={formatFull(cellDate)}
                          aria-pressed={selected}
                          aria-current={isToday ? "date" : undefined}
                          aria-disabled={disabled || undefined}
                          className={cn(
                            styles["date-picker-day"],
                            selected && styles.selected,
                            isToday && styles.today,
                          )}
                          onClick={() => selectDate(cellDate)}
                          onFocus={() => {
                            if (!isSameDay(cellDate, focusDate))
                              setFocusDate(cellDate);
                          }}
                        >
                          {day}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
