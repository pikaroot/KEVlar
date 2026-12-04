"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sun, Moon, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCENTS = [
  { id: "green", hex: "#4cc38a", label: "Green" },
  { id: "orange", hex: "#e89b54", label: "Orange" },
  { id: "blue", hex: "#5fa8f0", label: "Blue" },
  { id: "violet", hex: "#a68bf0", label: "Violet" },
] as const;

type AccentId = (typeof ACCENTS)[number]["id"];
type ThemeMode = "light" | "dark";

function dailyAccent(): AccentId {
  const d = new Date();
  const idx =
    Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) %
    ACCENTS.length;
  return ACCENTS[idx].id;
}

function updateFavicons(accent: AccentId) {
  const links = document.querySelectorAll<HTMLLinkElement>("link[data-pk-icon]");
  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href) {
      link.setAttribute(
        "href",
        href.replace(/(favicon|icon)-(?:green|orange|blue|violet)\./, `$1-${accent}.`)
      );
    }
  });
}

function applyAccentToDom(accent: AccentId) {
  const root = document.documentElement;
  if (accent === "green") root.removeAttribute("data-accent");
  else root.setAttribute("data-accent", accent);
  updateFavicons(accent);
}

function applyThemeToDom(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.setAttribute("data-theme", mode);
}

export function TopBar({ onReset }: { onReset?: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [accent, setAccent] = useState<AccentId>("green");
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const curAcc = (root.getAttribute("data-accent") || "green") as AccentId;
    setAccent(ACCENTS.some((a) => a.id === curAcc) ? curAcc : "green");
    setTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

    const onStorage = (ev: StorageEvent) => {
      if (ev.key === "kevlar.theme") {
        const next: ThemeMode = ev.newValue === "light" ? "light" : "dark";
        applyThemeToDom(next);
        setTheme(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function onPickAccent(id: AccentId) {
    try {
      const stored = sessionStorage.getItem("pk-accent");
      if (stored === id) {
        sessionStorage.removeItem("pk-accent");
        const auto = dailyAccent();
        applyAccentToDom(auto);
        setAccent(auto);
        return;
      }
      sessionStorage.setItem("pk-accent", id);
    } catch {
      /* ignore storage restrictions */
    }
    applyAccentToDom(id);
    setAccent(id);
  }

  function onToggleTheme() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("kevlar.theme", next);
    } catch {
      /* ignore storage restrictions */
    }
    applyThemeToDom(next);
    setTheme(next);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={(e) => {
            if (onReset) {
              e.preventDefault();
              onReset();
            }
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-slate-900 transition hover:opacity-90 dark:text-zinc-100"
        >
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] shadow-sm"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
              <path
                d="M4.5 6.5L8.5 10L4.5 13.5"
                stroke="rgb(var(--acc-500))"
                strokeWidth="2"
                strokeLinecap="square"
              />
              <path
                d="M10.5 13.5H15.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
          </span>
          <span>pikaroot</span>
          <span className="-mx-1 font-normal text-slate-400 dark:text-zinc-600">/</span>
          <span className="font-mono text-[13px] font-semibold text-indigo-600 dark:text-indigo-400">
            kevlar
          </span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <a
            href="https://pikaroot.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-md px-2.5 py-1.5 font-mono text-xs text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100 sm:inline-flex"
          >
            pikaroot.com
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>

          <a
            href="https://github.com/pikaroot/KEVlar"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-md px-2.5 py-1.5 font-mono text-xs text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100 md:inline-flex"
          >
            GitHub
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>

          {/* 4-dot Accent Color Switch */}
          <div
            role="group"
            aria-label="Accent color"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5"
          >
            {ACCENTS.map((c) => {
              const active = mounted && accent === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onPickAccent(c.id)}
                  aria-label={`Switch accent to ${c.label}`}
                  aria-pressed={active}
                  title={`Accent: ${c.label} (click active to reset to daily)`}
                  style={{ backgroundColor: c.hex, color: c.hex }}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    active
                      ? "scale-110 opacity-100 ring-2 ring-[var(--surface)] ring-offset-2 ring-offset-current"
                      : "opacity-45 hover:scale-110 hover:opacity-90"
                  )}
                />
              );
            })}
          </div>

          {/* Sun / Moon Light-Dark Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
                : "Toggle light or dark mode"
            }
            aria-pressed={mounted && theme === "light"}
            title={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
                : "Toggle theme"
            }
            className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-slate-600 transition hover:border-indigo-500/40 hover:bg-[var(--surface-2)] hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-300 dark:hover:text-indigo-400"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-0" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
