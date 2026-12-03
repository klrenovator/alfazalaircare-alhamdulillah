"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Clock3, Loader2, Search, Sparkles, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { kindLabels, searchPath, searchUi } from "@/lib/search/i18n";
import type { SuggestionItem } from "@/lib/search/types";

const HISTORY_KEY = "alfazal:search-history";
const HISTORY_LIMIT = 5;

function readHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string").slice(0, HISTORY_LIMIT) : [];
  } catch {
    return [];
  }
}

function writeHistory(query: string) {
  if (typeof window === "undefined") return;
  const trimmed = query.trim();
  if (trimmed.length < 2) return;
  try {
    const next = [trimmed, ...readHistory().filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(
      0,
      HISTORY_LIMIT,
    );
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Private mode or a full quota — history is a convenience, not a feature.
  }
}

interface HeroSearchProps {
  locale: Locale;
  variant?: "hero" | "page";
  defaultQuery?: string;
  showChips?: boolean;
  autoFocus?: boolean;
}

export function HeroSearch({
  locale,
  variant = "hero",
  defaultQuery = "",
  showChips = true,
  autoFocus = false,
}: HeroSearchProps) {
  const ui = searchUi[locale];
  const router = useRouter();
  const listId = useId();
  const inputId = useId();

  const [value, setValue] = useState(defaultQuery);
  // Keep in step with the URL without an effect: React's documented pattern
  // for adjusting state when a prop changes.
  const [seenDefault, setSeenDefault] = useState(defaultQuery);
  if (defaultQuery !== seenDefault) {
    setSeenDefault(defaultQuery);
    setValue(defaultQuery);
  }
  const [suggested, setSuggested] = useState<{ query: string; items: SuggestionItem[] }>({
    query: "",
    items: [],
  });
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [history, setHistory] = useState<string[]>(readHistory);

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Debounced autocomplete. 150 ms is fast enough to feel live and slow enough
  // to avoid a request per keystroke; in-flight requests are aborted on change.
  useEffect(() => {
    const query = value.trim();
    if (query.length < 2) return;

    let cancelled = false;
    const controller = new AbortController();
    abortRef.current = controller;

    const timer = setTimeout(() => {
      setPending(true);
      fetch(`/api/search?mode=suggest&locale=${locale}&q=${encodeURIComponent(query)}`, {
        signal: controller.signal,
      })
        .then((response) => (response.ok ? response.json() : { suggestions: [] }))
        .then((data: { suggestions?: SuggestionItem[] }) => {
          if (cancelled) return;
          setSuggested({ query, items: data.suggestions ?? [] });
          setActive(-1);
        })
        .catch(() => {
          // Aborted or offline — the field still works on submit.
        })
        .finally(() => {
          if (!cancelled) setPending(false);
        });
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, locale]);

  const current = value.trim();
  const items = suggested.query === current ? suggested.items : [];
  const loading = pending && current.length >= 2;

  // Close on an outside click.
  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  // `/` focuses the field, the way a search-first site should behave.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (autoFocus && window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
  }, [autoFocus]);

  const submit = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;
      writeHistory(trimmed);
      setHistory(readHistory());
      setOpen(false);
      router.push(`${searchPath(locale)}?q=${encodeURIComponent(trimmed)}`);
    },
    [locale, router],
  );

  function choose(item: SuggestionItem) {
    if (item.href) {
      setOpen(false);
      router.push(item.href);
      return;
    }
    const query = item.query ?? item.label;
    setValue(query);
    submit(query);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActive((current) => (items.length ? (current + 1) % items.length : -1));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActive((current) => (items.length ? (current - 1 + items.length) % items.length : -1));
      return;
    }
    if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
      return;
    }
    if (event.key === "Enter") {
      const item = active >= 0 ? items[active] : undefined;
      if (item) {
        event.preventDefault();
        choose(item);
        return;
      }
      event.preventDefault();
      submit(value);
    }
  }

  const clearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch {
      // ignore
    }
  };

  const isHero = variant === "hero";
  const showHistory = open && value.trim().length < 2 && history.length > 0;

  return (
    <div ref={rootRef} className="relative w-full">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submit(value);
        }}
        className={
          isHero
            ? "group relative flex items-center gap-2 rounded-2xl bg-white/95 p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/40 backdrop-blur transition focus-within:ring-2 focus-within:ring-brand-300 sm:rounded-full sm:p-2"
            : "group relative flex items-center gap-2 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-ink-200 transition focus-within:ring-2 focus-within:ring-brand-500 sm:rounded-2xl sm:p-2"
        }
      >
        <span
          aria-hidden
          className={`ml-2 grid size-9 shrink-0 place-items-center rounded-full sm:ml-3 sm:size-10 ${
            isHero ? "bg-brand-50 text-brand-700" : "bg-ink-50 text-ink-500"
          }`}
        >
          <Search className="size-[18px]" />
        </span>

        <label htmlFor={inputId} className="sr-only">
          {ui.ariaLabel}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={ui.placeholder}
          autoComplete="off"
          enterKeyHint="search"
          aria-label={ui.ariaLabel}
          role="combobox"
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          className={`min-w-0 flex-1 appearance-none bg-transparent py-3 text-[15px] font-medium text-ink-900 outline-none placeholder:font-normal placeholder:text-ink-400 sm:text-base [&::-webkit-search-cancel-button]:appearance-none ${
            isHero ? "sm:py-3.5" : ""
          }`}
        />

        {loading ? (
          <Loader2 aria-hidden className="size-4 shrink-0 animate-spin text-ink-400" />
        ) : null}

        {value ? (
          <button
            type="button"
            onClick={() => {
              setValue("");
              setSuggested({ query: "", items: [] });
              setOpen(false);
              inputRef.current?.focus();
            }}
            aria-label={ui.clear}
            className="grid size-8 shrink-0 place-items-center rounded-full text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
          >
            <X aria-hidden className="size-4" />
          </button>
        ) : null}

        <button
          type="submit"
          className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-semibold text-white transition sm:rounded-full sm:px-5 sm:py-3 ${
            isHero
              ? "bg-brand-600 hover:bg-brand-700"
              : "bg-ink-900 hover:bg-ink-800"
          }`}
        >
          <Search aria-hidden className="size-4 sm:hidden" />
          <span className="hidden sm:inline">{ui.searchButton}</span>
          <span className="sr-only sm:hidden">{ui.searchButton}</span>
        </button>
      </form>

      {showChips ? (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
              isHero ? "text-white/45" : "text-ink-400"
            }`}
          >
            {ui.homeChipsLabel}
          </span>
          {ui.homeChips.map((chip) => (
            <Link
              key={chip}
              href={`${searchPath(locale)}?q=${encodeURIComponent(chip)}`}
              prefetch={false}
              onClick={() => writeHistory(chip)}
              className={
                isHero
                  ? "rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12.5px] font-medium text-white/75 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
                  : "rounded-full border border-ink-200 bg-white px-3 py-1 text-[12.5px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
              }
            >
              {chip}
            </Link>
          ))}
        </div>
      ) : null}

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-label={ui.suggestions}
          className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-[0_24px_60px_-24px_rgba(6,18,31,0.45)]"
        >
          {showHistory ? (
            <div className="border-b border-ink-100 p-2">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
                  <Clock3 aria-hidden className="size-3.5" />
                  {ui.recent}
                </span>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="text-[11.5px] font-semibold text-ink-400 underline-offset-4 hover:text-ink-700 hover:underline"
                >
                  {ui.clearRecent}
                </button>
              </div>
              {history.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setValue(item);
                    submit(item);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[13.5px] text-ink-700 hover:bg-ink-50"
                >
                  <Clock3 aria-hidden className="size-3.5 text-ink-300" />
                  {item}
                </button>
              ))}
            </div>
          ) : null}

          {items.length > 0 ? (
            <ul role="presentation" className="max-h-[22rem] overflow-y-auto p-1.5">
              {items.map((item, index) => (
                <li key={`${item.label}-${index}`} role="presentation">
                  <button
                    type="button"
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={active === index}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(item)}
                    className={`flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition ${
                      active === index ? "bg-brand-50" : "hover:bg-ink-50"
                    }`}
                  >
                    {item.href ? (
                      <ArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-300" />
                    ) : (
                      <Search aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-300" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-semibold text-ink-900">
                        {item.label}
                      </span>
                      {item.kind ? (
                        <span className="text-[11.5px] text-ink-400">{kindLabels[locale][item.kind]}</span>
                      ) : (
                        <span className="text-[11.5px] text-ink-400">{ui.suggestions}</span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {items.length === 0 && !showHistory ? (
            <div className="flex items-center gap-2 px-4 py-4 text-[13px] text-ink-500">
              <Sparkles aria-hidden className="size-4 text-brand-500" />
              {current.length >= 2 ? (loading ? ui.loading : ui.noSuggestions) : ui.popular}
            </div>
          ) : null}

          <div className="hidden border-t border-ink-100 bg-ink-50/60 px-4 py-2 text-[11px] text-ink-400 sm:block">
            {ui.keyboardHint}
          </div>
        </div>
      ) : null}
    </div>
  );
}
