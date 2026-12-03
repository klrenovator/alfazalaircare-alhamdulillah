"use client";

import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CornerDownLeft,
  Loader2,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  User,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { kindLabels, searchUi } from "@/lib/search/i18n";

interface AssistantLink {
  title: string;
  href: string;
  kind: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  links?: AssistantLink[];
  clarifying?: string;
  safety?: string;
  followUps?: string[];
  source?: "site" | "ai";
}

interface AssistantPanelProps {
  locale: Locale;
  initialQuery?: string;
  followUps?: string[];
}

const STORAGE_PREFIX = "alfazal:assistant:";

/** One assistant message: plain text, with bullets where the reply has them. */
function MessageBody({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2.5">
      {blocks.map((block, blockIndex) => {
        const lines = block.split("\n").filter(Boolean);
        const bullets = lines.filter((line) => line.startsWith("• "));
        const paragraphs = lines.filter((line) => !line.startsWith("• "));

        return (
          <div key={blockIndex} className="space-y-1.5">
            {paragraphs.map((line, index) => (
              <p key={`p-${index}`} className="text-[13px] leading-relaxed">
                {line}
              </p>
            ))}
            {bullets.length ? (
              <ul className="space-y-1">
                {bullets.map((line, index) => (
                  <li key={`b-${index}`} className="flex gap-2 text-[13px] leading-relaxed">
                    <span aria-hidden className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-40" />
                    <span>{line.replace(/^•\s*/, "")}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function AssistantPanel({ locale, initialQuery, followUps = [] }: AssistantPanelProps) {
  const ui = searchUi[locale];
  const storageKey = `${STORAGE_PREFIX}${locale}`;

  const [messages, setMessages] = useState<Message[]>([]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prompts, setPrompts] = useState<string[]>(followUps);

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Survive a navigation: a follow-up should not restart the conversation.
  // Read after mount (the server has no sessionStorage) and mark the update as
  // a transition so hydration stays consistent.
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return;
      const restored = parsed
        .filter(
          (item): item is Message =>
            typeof item === "object" &&
            item !== null &&
            ((item as Message).role === "user" || (item as Message).role === "assistant") &&
            typeof (item as Message).content === "string",
        )
        .slice(-8);
      if (restored.length) startTransition(() => setMessages(restored));
    } catch {
      // Storage disabled — the panel still works for the current page view.
    }
  }, [storageKey]);

  useEffect(() => {
    if (!messages.length) return;
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(messages.slice(-8)));
    } catch {
      // ignore
    }
  }, [messages, storageKey]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const reset = useCallback(() => {
    setMessages([]);
    setError(null);
    setPrompts(followUps);
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    inputRef.current?.focus();
  }, [followUps, storageKey]);

  const ask = useCallback(
    async (question: string) => {
      const clean = question.trim();
      if (!clean || busy) return;

      setError(null);
      setBusy(true);
      setValue("");

      const nextMessages: Message[] = [...messages, { role: "user", content: clean }];
      setMessages(nextMessages);

      try {
        const response = await fetch("/api/assistant", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            question: clean,
            locale,
            contextQuery: initialQuery,
            history: messages.slice(-6).map((message) => ({
              role: message.role,
              content: message.content,
            })),
          }),
        });

        if (!response.ok) throw new Error("assistant failed");
        const data = (await response.json()) as {
          reply: string;
          links?: AssistantLink[];
          followUps?: string[];
          clarifying?: string;
          safety?: string;
          source?: "site" | "ai";
        };

        setMessages([
          ...nextMessages,
          {
            role: "assistant",
            content: data.reply,
            links: data.links,
            clarifying: data.clarifying,
            safety: data.safety,
            followUps: data.followUps,
            source: data.source,
          },
        ]);
        if (data.followUps?.length) setPrompts(data.followUps);
      } catch {
        setMessages(nextMessages);
        setError(ui.assistantError);
      } finally {
        setBusy(false);
      }
    },
    [busy, initialQuery, locale, messages, ui.assistantError],
  );

  return (
    <section
      id="assistant"
      aria-labelledby="assistant-heading"
      className="overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-sm"
    >
      <div className="flex items-start justify-between gap-3 border-b border-ink-100 bg-gradient-to-br from-ink-950 to-brand-950 p-5 text-white sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
            <Bot aria-hidden className="size-5 text-brand-200" />
          </span>
          <div>
            <h2 id="assistant-heading" className="font-display text-lg font-bold">
              {ui.assistantTitle}
            </h2>
            <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-white/65">{ui.assistantIntro}</p>
          </div>
        </div>
        {messages.length ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw aria-hidden className="size-3.5" />
            {ui.assistantReset}
          </button>
        ) : null}
      </div>

      <div className="p-5 sm:p-6">
        {messages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/50 p-4">
            <p className="flex items-center gap-2 text-[12.5px] text-ink-500">
              <MessageSquareText aria-hidden className="size-4 text-ink-400" />
              {ui.assistantEmpty}
            </p>
            {prompts.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => ask(prompt)}
                    className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div
            ref={logRef}
            aria-live="polite"
            aria-busy={busy}
            className="max-h-[30rem] space-y-4 overflow-y-auto pr-1"
          >
            {messages.map((message, index) => (
              <div key={index} className="flex gap-3">
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${
                    message.role === "user" ? "bg-ink-100 text-ink-500" : "bg-brand-600 text-white"
                  }`}
                >
                  {message.role === "user" ? (
                    <User aria-hidden className="size-4" />
                  ) : (
                    <Sparkles aria-hidden className="size-4" />
                  )}
                </span>
                <div
                  className={`min-w-0 flex-1 rounded-2xl px-3.5 py-3 ${
                    message.role === "user"
                      ? "bg-ink-50 text-ink-800"
                      : "border border-ink-100 bg-white text-ink-700"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <>
                      {message.safety ? (
                        <div className="mb-2.5 flex items-start gap-2 rounded-xl border border-amber-300/70 bg-amber-50 p-2.5 text-[12px] leading-relaxed text-amber-900">
                          <AlertTriangle aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                          <span>{message.safety}</span>
                        </div>
                      ) : null}
                      <MessageBody text={message.content} />
                      {message.clarifying ? (
                        <p className="mt-3 rounded-xl bg-brand-50 px-3 py-2 text-[12.5px] font-medium text-brand-900">
                          {message.clarifying}
                        </p>
                      ) : null}
                      {message.links?.length ? (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {message.links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              className="inline-flex items-center gap-1 rounded-full border border-ink-200 px-2.5 py-1 text-[11.5px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                            >
                              {link.title}
                              <ArrowRight aria-hidden className="size-3" />
                            </Link>
                          ))}
                        </div>
                      ) : null}
                      {message.source === "site" ? (
                        <p className="mt-2 text-[10.5px] uppercase tracking-[0.1em] text-ink-300">
                          {kindLabels[locale].page} · {ui.assistantTitle}
                        </p>
                      ) : null}
                    </>
                  ) : (
                    <p className="text-[13px] leading-relaxed">{message.content}</p>
                  )}
                </div>
              </div>
            ))}

            {busy ? (
              <div className="flex items-center gap-2 pl-11 text-[12.5px] text-ink-400">
                <Loader2 aria-hidden className="size-3.5 animate-spin" />
                {ui.assistantThinking}
              </div>
            ) : null}
          </div>
        )}

        {error ? (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-[12.5px] text-red-700">
            {error}
          </p>
        ) : null}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void ask(value);
          }}
          className="mt-4"
        >
          <label htmlFor="assistant-input" className="sr-only">
            {ui.assistantPlaceholder}
          </label>
          <div className="flex items-end gap-2 rounded-2xl border border-ink-200 bg-white p-1.5 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
            <textarea
              ref={inputRef}
              id="assistant-input"
              rows={1}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void ask(value);
                }
              }}
              placeholder={ui.assistantPlaceholder}
              className="max-h-32 min-h-[2.5rem] flex-1 resize-none bg-transparent px-2.5 py-2 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400"
            />
            <button
              type="submit"
              disabled={busy || value.trim().length < 2}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink-900 px-3.5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <CornerDownLeft aria-hidden className="size-4" />}
              {ui.assistantSend}
            </button>
          </div>
        </form>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-relaxed text-ink-400 sm:max-w-xl">{ui.assistantDisclaimer}</p>
          <Link
            href={href(locale, "contact")}
            className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-brand-700 hover:text-brand-800"
          >
            {ui.ctaQuote}
            <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
