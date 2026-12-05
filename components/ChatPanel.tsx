"use client";

import { useEffect, useRef } from "react";
import {
  FiAlertTriangle,
  FiArrowUpRight,
  FiLock,
  FiMic,
  FiPlus,
  FiSend,
  FiSquare,
  FiTrash2,
} from "react-icons/fi";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { ChatMessage, ChatSession } from "@/lib/localChatDb";
import Markdown from "@/components/Markdown";

interface ChatPanelProps {
  t: Dictionary;
  locale: Locale;
  sessions: ChatSession[];
  activeSession: ChatSession | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onClearHistory: () => void;
  input: string;
  onInputChange: (value: string) => void;
  onSend: (text: string) => void;
  isSending: boolean;
  isListening: boolean;
  voiceNotice: string;
  onToggleVoice: () => void;
}

function formatTime(ts: number, locale: Locale) {
  return new Date(ts).toLocaleTimeString(locale === "ar" ? "ar-EG" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(ts: number, locale: Locale) {
  return new Date(ts).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** The assistant's "seal" — a small stamped monogram. */
function Seal({ size = "sm" }: { size?: "sm" | "lg" }) {
  const dims = size === "lg" ? "h-14 w-14 text-xl" : "h-9 w-9 text-sm";
  return (
    <span
      aria-hidden
      className={`${dims} shrink-0 grid place-items-center rounded-full bg-pen text-paper font-display italic font-semibold ring-[1.5px] ring-ink ring-offset-2 ring-offset-sheet -rotate-6`}
    >
      eB
    </span>
  );
}

function MessageItem({
  message,
  t,
  locale,
}: {
  message: ChatMessage;
  t: Dictionary;
  locale: Locale;
}) {
  const time = formatTime(message.createdAt, locale);

  if (message.role === "user") {
    return (
      <div className="flex justify-end animate-rise">
        <div className="max-w-[85%] sm:max-w-[75%]">
          <p className="mb-1.5 text-end font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-faint">
            {t.youLabel} · {time}
          </p>
          <div className="rounded-2xl rounded-se-sm bg-ink px-4 py-3 text-[0.95rem] leading-relaxed text-paper whitespace-pre-line shadow-[3px_3px_0_0_var(--color-pen)]">
            {message.content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 animate-rise">
      <Seal />
      <div className="min-w-0 flex-1 max-w-[92%]">
        <p className="mb-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-faint">
          {t.botLabel} · {time}
        </p>
        {message.isError ? (
          <div className="flex items-start gap-2.5 rounded-2xl rounded-ss-sm border-[1.5px] border-margin bg-margin-wash px-4 py-3 text-sm leading-relaxed text-ink">
            <FiAlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-margin" />
            <span>{message.content}</span>
          </div>
        ) : (
          <div className="rounded-2xl rounded-ss-sm border border-rule bg-sheet px-4 sm:px-5 py-3.5">
            <Markdown content={message.content} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChatPanel({
  t,
  locale,
  sessions,
  activeSession,
  onSelectSession,
  onNewChat,
  onClearHistory,
  input,
  onInputChange,
  onSend,
  isSending,
  isListening,
  voiceNotice,
  onToggleVoice,
}: ChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const messages = activeSession?.messages ?? [];
  const isEmpty = messages.length === 0;

  // Keep the latest message in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, isSending, activeSession?.id]);

  // Auto-grow the composer up to a limit.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  }, [input]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
      {/* ── Session notebook (index) ── */}
      <aside className="lg:col-span-3 flex flex-col gap-4 lg:h-[calc(100dvh-8.5rem)] lg:sticky lg:top-[6.5rem]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onNewChat}
            className="shadow-press flex-1 flex items-center justify-center gap-2 h-11 rounded-xl border-[1.5px] border-ink bg-marker text-ink text-sm font-semibold"
          >
            <FiPlus className="h-4 w-4" />
            <span>{t.newChat}</span>
          </button>
          <button
            type="button"
            onClick={onClearHistory}
            title={t.clearHistory}
            aria-label={t.clearHistory}
            className="h-11 w-11 grid place-items-center rounded-xl border-[1.5px] border-ink bg-sheet text-ink-soft transition-colors hover:bg-margin hover:text-paper"
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="hidden lg:flex items-baseline justify-between border-b-[1.5px] border-ink pb-2">
          <h2 className="text-lg font-semibold">{t.notebookTitle}</h2>
          <span className="font-mono text-xs text-ink-faint">
            {String(sessions.length).padStart(2, "0")}
          </span>
        </div>

        <nav className="scroll-ink flex lg:flex-col gap-2 lg:gap-0.5 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:flex-1 -mx-1 px-1 pb-1">
          {sessions.length === 0 ? (
            <p className="py-4 text-center text-xs text-ink-faint">{t.noChatsYet}</p>
          ) : (
            sessions.map((s, i) => {
              const active = activeSession?.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSession(s.id)}
                  aria-current={active ? "true" : undefined}
                  className={`group shrink-0 lg:shrink flex items-baseline gap-3 rounded-lg px-3 py-2.5 text-start transition-colors max-w-[15rem] lg:max-w-none border-[1.5px] lg:border-0 ${
                    active
                      ? "border-ink bg-sheet lg:bg-sheet/80"
                      : "border-rule bg-sheet/50 lg:bg-transparent hover:bg-sheet/70"
                  }`}
                >
                  <span
                    className={`font-mono text-[0.7rem] ${
                      active ? "text-margin font-semibold" : "text-ink-faint"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`truncate text-sm ${
                      active ? "font-semibold text-ink" : "text-ink-soft group-hover:text-ink"
                    }`}
                  >
                    <span className={active ? "marker" : ""}>{s.title || t.untitledChat}</span>
                  </span>
                </button>
              );
            })
          )}
        </nav>

        <div className="hidden lg:flex items-start gap-2.5 rounded-xl border border-dashed border-ink-faint/60 p-3 text-xs leading-relaxed text-ink-soft">
          <FiLock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" />
          <span>{t.localStorageNote}</span>
        </div>
      </aside>

      {/* ── The sheet ── */}
      <section className="lg:col-span-9 shadow-sheet relative flex flex-col overflow-hidden rounded-[1.4rem] border-[1.5px] border-ink bg-sheet h-[calc(100dvh-13rem)] min-h-[30rem] lg:h-[calc(100dvh-8.5rem)]">
        {/* Page header */}
        <header className="flex items-center justify-between gap-3 border-b border-rule px-5 sm:px-7 py-3">
          <div className="min-w-0">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-margin">
              {activeSession ? formatDate(activeSession.updatedAt, locale) : ""}
            </p>
            <h2 className="truncate text-base sm:text-lg font-semibold">
              {activeSession?.title || t.untitledChat}
            </h2>
          </div>
          <span className="shrink-0 rounded-full border border-rule px-2.5 py-1 font-mono text-[0.7rem] text-ink-soft">
            {String(messages.length).padStart(2, "0")} ✎
          </span>
        </header>

        {/* Margin rule */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 start-3 sm:start-4 w-[1.5px] bg-margin/35"
        />

        {/* Messages */}
        <div
          ref={scrollRef}
          className="scroll-ink flex-1 overflow-y-auto px-5 sm:px-8 py-6"
          aria-live="polite"
        >
          {isEmpty ? (
            <div className="mx-auto flex h-full max-w-2xl flex-col justify-center py-4">
              <Seal size="lg" />
              <h3 className="mt-5 text-2xl sm:text-3xl font-semibold leading-snug">
                {t.emptyTitle}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
                {t.emptyHint}
              </p>

              <p className="mt-7 mb-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-faint">
                {t.quickPromptsTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.quickPrompts.map((q, i) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isSending}
                    onClick={() => onSend(q)}
                    style={{ animationDelay: `${i * 60}ms` }}
                    className="shadow-press animate-rise group flex items-start gap-3 rounded-xl border-[1.5px] border-ink bg-paper px-4 py-3.5 text-start text-sm leading-relaxed text-ink disabled:opacity-60"
                  >
                    <span className="font-mono text-xs font-semibold text-margin mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{q}</span>
                    <FiArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-pen rtl:-scale-x-100" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((m) => (
                <MessageItem key={m.id} message={m} t={t} locale={locale} />
              ))}

              {isSending && (
                <div className="flex items-center gap-3 animate-rise">
                  <Seal />
                  <div className="flex items-center gap-3 rounded-2xl rounded-ss-sm border border-dashed border-ink-faint/60 px-4 py-3">
                    <span className="flex gap-1" aria-hidden>
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="h-2 w-2 rounded-full bg-pen animate-ink-dot"
                          style={{ animationDelay: `${d * 0.15}s` }}
                        />
                      ))}
                    </span>
                    <span className="text-xs text-ink-soft">{t.thinking}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="border-t border-rule bg-paper/60 px-4 sm:px-7 pt-3 pb-4">
          {!isEmpty && (
            <div className="scroll-ink mb-3 flex items-center gap-2 overflow-x-auto pb-1">
              <span className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-faint">
                {t.tryAsking}
              </span>
              {t.quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isSending}
                  onClick={() => onSend(q)}
                  className="shrink-0 max-w-[18rem] truncate rounded-full border border-ink/25 bg-sheet px-3 py-1.5 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {(isListening || voiceNotice) && (
            <p
              className={`mb-2 flex items-center gap-2 text-xs ${
                isListening ? "text-margin" : "text-ink-soft"
              }`}
            >
              {isListening && (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-margin opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-margin" />
                </span>
              )}
              {isListening ? t.listening : voiceNotice}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSend(input);
            }}
            className="flex items-end gap-2 rounded-2xl border-[1.5px] border-ink bg-sheet p-1.5 shadow-[3px_3px_0_0_var(--color-ink)] focus-within:shadow-[3px_3px_0_0_var(--color-pen)] transition-shadow"
          >
            <button
              type="button"
              onClick={onToggleVoice}
              title={isListening ? t.listening : "Mic"}
              aria-pressed={isListening}
              className={`h-10 w-10 shrink-0 grid place-items-center rounded-xl transition-colors ${
                isListening
                  ? "bg-margin text-paper"
                  : "text-ink-soft hover:bg-paper-deep hover:text-ink"
              }`}
            >
              {isListening ? <FiSquare className="h-4 w-4" /> : <FiMic className="h-[1.1rem] w-[1.1rem]" />}
            </button>

            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  onSend(input);
                }
              }}
              placeholder={t.chatPlaceholder}
              className="flex-1 resize-none bg-transparent px-1 py-2.5 text-[0.95rem] leading-relaxed text-ink placeholder:text-ink-faint focus:outline-none focus-visible:outline-none"
            />

            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="h-10 shrink-0 flex items-center gap-2 rounded-xl bg-pen px-3.5 sm:px-4 text-sm font-semibold text-paper transition-colors hover:bg-pen-bright disabled:bg-ink-faint/40 disabled:text-sheet"
            >
              <span className="hidden sm:inline">{t.send}</span>
              <FiSend className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
