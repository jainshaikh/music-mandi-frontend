"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

// The campaign builder's choice chips with their selection exposed
// (A11Y-20). Same buttons and classes as before; `selectedClassName` still
// draws the selected look, and the role/state carries it for screen readers.

type Common = {
  /** id of the visible group label, or `label` when there isn't one. */
  labelledBy?: string;
  label?: string;
  id?: string;
  className: string;
  style?: React.CSSProperties;
  chipClassName: string;
  selectedClassName: string;
};

// One choice: an APG radio group. The checked chip is the group's only Tab
// stop; arrow keys (and Home/End) move the choice and focus together.
export function RadioChips<T extends string>({
  options,
  value,
  onChange,
  labelledBy,
  label,
  id,
  className,
  style,
  chipClassName,
  selectedClassName,
}: Common & {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const checkedIndex = options.findIndex((o) => o.value === value);
  const tabStop = checkedIndex >= 0 ? checkedIndex : 0;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = options.length - 1;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (to < 0) return;
    e.preventDefault();
    onChange(options[to].value);
    refs.current[to]?.focus();
  };

  return (
    <div
      className={className}
      style={style}
      id={id}
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
    >
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          tabIndex={i === tabStop ? 0 : -1}
          className={cn(chipClassName, o.value === value && selectedClassName)}
          onClick={() => onChange(o.value)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// Any number of choices: a labelled group of checkboxes, each its own Tab
// stop; Space (or Enter) toggles.
export function CheckboxChips({
  options,
  selected,
  onToggle,
  labelledBy,
  label,
  id,
  className,
  style,
  chipClassName,
  selectedClassName,
}: Common & {
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div
      className={className}
      style={style}
      id={id}
      role="group"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
    >
      {options.map((o) => {
        const checked = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            role="checkbox"
            aria-checked={checked}
            className={cn(chipClassName, checked && selectedClassName)}
            onClick={() => onToggle(o)}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
