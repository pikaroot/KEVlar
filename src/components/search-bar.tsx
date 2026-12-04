"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Loader2, X, Tag, Package, Hash } from "lucide-react";
import { SUGGESTION_CHIPS } from "@/lib/alias-dictionary";
import { getSuggestions, Suggestion } from "@/lib/suggestions";
import { cn } from "@/lib/utils";

const KIND_ICON = {
  alias: Tag,
  product: Package,
  cve: Hash,
} as const;

export function SearchBar({
  onSearch,
  isLoading,
  initialValue = "",
}: {
  onSearch: (query: string) => void;
  isLoading: boolean;
  initialValue?: string;
}) {
  const [value, setValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  // Close the dropdown on an outside click.
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const suggestions = useMemo<Suggestion[]>(
    () => (open ? getSuggestions(value) : []),
    [value, open]
  );

  function submit(q: string) {
    const trimmed = q.trim();
    if (!trimmed) return;
    setOpen(false);
    setActive(-1);
    onSearch(trimmed);
  }

  function choose(s: Suggestion) {
    setValue(s.value);
    setActive(-1);
    if (s.submit) {
      submit(s.value);
    } else {
      setOpen(true);
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (el) {
          el.focus();
          el.setSelectionRange(s.value.length, s.value.length);
        }
      });
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) {
      if (e.key === "ArrowDown" && value.trim()) setOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      if (active >= 0 && active < suggestions.length) {
        e.preventDefault();
        choose(suggestions[active]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    } else if (e.key === "Tab" && active >= 0) {
      e.preventDefault();
      choose(suggestions[active]);
    }
  }

  return (
    <div className="w-full" ref={boxRef}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
        className="relative"
      >
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => value.trim() && setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="CVE-2024-4577, PHP2SHELL, php 8.0.39, or a keyword…"
          spellCheck={false}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && suggestions.length > 0}
          aria-controls="search-suggestions"
          aria-activedescendant={active >= 0 ? `suggestion-${active}` : undefined}
          aria-label="Vulnerability search"
          className="w-full rounded-xl border border-slate-300 bg-white py-4 pl-12 pr-28 font-mono text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/[0.14] dark:bg-[#101315] dark:text-zinc-100 dark:shadow-lg dark:placeholder:text-zinc-500 dark:focus:border-indigo-500/60"
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
          {value && !isLoading && (
            <button
              type="button"
              onClick={() => {
                setValue("");
                setOpen(false);
                inputRef.current?.focus();
              }}
              className="rounded-md p-2 text-slate-400 transition hover:text-slate-700 dark:text-zinc-500 dark:hover:text-zinc-300"
              aria-label="Clear"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !value.trim()}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition",
              "bg-indigo-500 text-white hover:bg-indigo-600 dark:text-zinc-950 dark:hover:bg-indigo-400",
              "disabled:cursor-not-allowed disabled:opacity-50"
            )}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* Autocomplete dropdown */}
        {open && suggestions.length > 0 && (
          <ul
            id="search-suggestions"
            role="listbox"
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur dark:border-white/[0.12] dark:bg-[#161a1d]/95"
          >
            {suggestions.map((s, i) => {
              const Icon = KIND_ICON[s.kind];
              return (
                <li
                  key={s.value}
                  id={`suggestion-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    choose(s);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm transition-colors",
                    i === active
                      ? "bg-indigo-500/12 text-slate-900 dark:bg-indigo-500/15 dark:text-zinc-100"
                      : "text-slate-700 dark:text-zinc-300"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 flex-shrink-0",
                      s.kind === "alias"
                        ? "text-rose-600 dark:text-rose-400"
                        : s.kind === "cve"
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "text-emerald-600 dark:text-emerald-400"
                    )}
                  />
                  <span className="truncate font-mono">{s.label}</span>
                  {s.detail && (
                    <span className="ml-auto flex-shrink-0 font-mono text-xs text-slate-400 dark:text-zinc-500">
                      {s.detail}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </form>

      {/* Suggestion chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-slate-400 dark:text-zinc-500">Try:</span>
        {SUGGESTION_CHIPS.map((chip) => (
          <button
            key={chip.query}
            type="button"
            onClick={() => {
              setValue(chip.query);
              submit(chip.query);
            }}
            disabled={isLoading}
            className="rounded-md border border-slate-200 bg-white/90 px-3 py-1 font-mono text-xs text-slate-600 shadow-sm transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-700 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#101315] dark:text-zinc-400 dark:hover:text-indigo-300"
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  );
}
