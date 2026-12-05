"use client";

import { useEffect, useRef, useState } from "react";
import { FiBookOpen, FiMessageCircle } from "react-icons/fi";
import { dictionaries, type ChatErrorCode, type Locale } from "@/i18n/dictionaries";
import type { StudyTopic } from "@/data/eBusinessKnowledge";
import {
  clearAllSessionsLocal,
  getAllSessionsLocal,
  saveSessionLocal,
  type ChatMessage,
  type ChatSession,
} from "@/lib/localChatDb";
import { startVoiceRecognition } from "@/lib/speechToText";
import ChatPanel from "@/components/ChatPanel";
import StudyHub from "@/components/StudyHub";
import LanguageToggle from "@/components/LanguageToggle";

type Tab = "chat" | "study";

function createNewSession(locale: Locale, title: string): ChatSession {
  const now = Date.now();
  return {
    id: `session-${now}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    locale,
    updatedAt: now,
    messages: [],
  };
}

/** First words of the question, cut at a word boundary. */
function toSessionTitle(text: string, max = 48): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.:;،؛؟?]+$/, "")}…`;
}

const KNOWN_ERROR_CODES: ChatErrorCode[] = [
  "missing_key",
  "invalid_key",
  "model_unavailable",
  "rate_limited",
  "unknown",
];

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [activeTab, setActiveTab] = useState<Tab>("chat");
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [input, setInput] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceNotice, setVoiceNotice] = useState<string>("");

  const stopVoiceRef = useRef<(() => void) | null>(null);

  const t = dictionaries[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const savedLang = window.localStorage.getItem("ebiz_locale");
    const initialLocale: Locale = savedLang === "en" ? "en" : "ar";
    (async () => {
      // Restore the saved language after mount (localStorage is client-only).
      setLocale(initialLocale);
      try {
        const existing = await getAllSessionsLocal();
        if (existing.length > 0) {
          setSessions(existing);
          setActiveSessionId(existing[0].id);
        } else {
          const fresh = createNewSession(initialLocale, dictionaries[initialLocale].untitledChat);
          await saveSessionLocal(fresh);
          setSessions([fresh]);
          setActiveSessionId(fresh.id);
        }
      } catch {
        const fallback = createNewSession(initialLocale, dictionaries[initialLocale].untitledChat);
        setSessions([fallback]);
        setActiveSessionId(fallback.id);
      }
    })();
  }, []);

  // Persist the language and keep <html lang/dir> in sync for fonts & a11y.
  useEffect(() => {
    window.localStorage.setItem("ebiz_locale", locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? null;

  async function handleNewChat() {
    const fresh = createNewSession(locale, t.untitledChat);
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    setActiveTab("chat");
    setVoiceNotice("");
    try {
      await saveSessionLocal(fresh);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  async function handleClearHistory() {
    try {
      await clearAllSessionsLocal();
    } catch {
      // Ignore storage errors
    }
    const fresh = createNewSession(locale, t.untitledChat);
    setSessions([fresh]);
    setActiveSessionId(fresh.id);
  }

  function handleToggleVoice() {
    setVoiceNotice("");
    if (isListening) {
      stopVoiceRef.current?.();
      stopVoiceRef.current = null;
      setIsListening(false);
      return;
    }

    setIsListening(true);
    const stopFn = startVoiceRecognition({
      locale,
      onTranscript: (spokenText) => {
        setInput((prev) => (prev ? `${prev} ${spokenText}` : spokenText));
      },
      onEnd: () => {
        setIsListening(false);
        stopVoiceRef.current = null;
      },
      onError: () => {
        setIsListening(false);
        stopVoiceRef.current = null;
        setVoiceNotice(t.voiceUnsupported);
      },
    });
    stopVoiceRef.current = stopFn;
  }

  async function sendMessage(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const currentSession = activeSession ?? createNewSession(locale, t.untitledChat);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: "user",
      content: trimmed,
      createdAt: Date.now(),
    };

    const updatedSession: ChatSession = {
      ...currentSession,
      title: currentSession.messages.length === 0 ? toSessionTitle(trimmed) : currentSession.title,
      locale,
      updatedAt: Date.now(),
      messages: [...currentSession.messages, userMsg],
    };

    setSessions((prev) => {
      const exists = prev.some((s) => s.id === updatedSession.id);
      const next = exists
        ? prev.map((s) => (s.id === updatedSession.id ? updatedSession : s))
        : [updatedSession, ...prev];
      return [...next].sort((a, b) => b.updatedAt - a.updatedAt);
    });
    setActiveSessionId(updatedSession.id);
    setInput("");
    setIsSending(true);
    setActiveTab("chat");

    try {
      await saveSessionLocal(updatedSession);
    } catch {
      // Continue even if local DB write fails
    }

    let botMsg: ChatMessage;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Error notes are UI-only; don't feed them back to the model.
          message: trimmed,
          locale,
          history: updatedSession.messages.filter((m) => !m.isError).slice(-8),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        code?: string;
      };

      if (res.ok && data.reply) {
        botMsg = {
          id: `msg-${Date.now()}-a`,
          role: "assistant",
          content: data.reply,
          createdAt: Date.now(),
        };
      } else {
        const code = KNOWN_ERROR_CODES.find((c) => c === data.code) ?? "unknown";
        botMsg = {
          id: `msg-${Date.now()}-e`,
          role: "assistant",
          content: t.apiErrors[code],
          createdAt: Date.now(),
          isError: true,
        };
      }
    } catch {
      botMsg = {
        id: `msg-${Date.now()}-e`,
        role: "assistant",
        content: t.apiErrors.network,
        createdAt: Date.now(),
        isError: true,
      };
    }

    const finalSession: ChatSession = {
      ...updatedSession,
      updatedAt: Date.now(),
      messages: [...updatedSession.messages, botMsg],
    };

    setSessions((prev) =>
      prev
        .map((s) => (s.id === finalSession.id ? finalSession : s))
        .sort((a, b) => b.updatedAt - a.updatedAt)
    );
    setIsSending(false);

    try {
      await saveSessionLocal(finalSession);
    } catch {
      // Ignore storage write error
    }
  }

  function handleAskTopic(topic: StudyTopic) {
    const prompt =
      locale === "ar"
        ? `لخّص لي موضوع "${topic.titleAr}" للمراجعة قبل الامتحان: الفكرة الأساسية، أهم المصطلحات، مثال من شركة حقيقية، وأكثر سؤال متوقع عليه`
        : `Give me an exam-ready review of "${topic.titleEn}": the core idea, key terms, a real company example, and the most likely exam question`;
    void sendMessage(prompt);
  }

  const tabs: { id: Tab; label: string; Icon: typeof FiBookOpen }[] = [
    { id: "chat", label: t.tabChat, Icon: FiMessageCircle },
    { id: "study", label: t.tabStudy, Icon: FiBookOpen },
  ];

  return (
    <div dir={dir} lang={locale} className="min-h-screen flex flex-col text-ink">
      {/* ── Masthead ── */}
      <header className="sticky top-0 z-20 border-b-[1.5px] border-ink bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Library-stamp logo */}
            <div
              aria-hidden
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-margin text-margin -rotate-12"
            >
              <div className="grid h-[2.45rem] w-[2.45rem] place-items-center rounded-full border border-dashed border-margin/70">
                <span className="font-display text-lg italic font-semibold leading-none">eB</span>
              </div>
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg sm:text-xl font-semibold leading-tight">
                {t.appTitle}
              </h1>
              <p className="mt-0.5 hidden sm:block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-soft">
                {t.courseBadge}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="flex items-center gap-1" aria-label="Sections">
              {tabs.map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      active ? "font-semibold text-ink" : "text-ink-soft hover:text-ink hover:bg-paper-deep/60"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-pen" : ""}`} />
                    <span className={active ? "marker" : ""}>{label}</span>
                  </button>
                );
              })}
            </nav>
            <LanguageToggle locale={locale} onChange={setLocale} />
          </div>
        </div>
      </header>

      {/* ── Desk ── */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6 lg:py-8">
        {activeTab === "chat" ? (
          <ChatPanel
            t={t}
            locale={locale}
            sessions={sessions}
            activeSession={activeSession}
            onSelectSession={setActiveSessionId}
            onNewChat={() => void handleNewChat()}
            onClearHistory={() => void handleClearHistory()}
            input={input}
            onInputChange={setInput}
            onSend={(text) => void sendMessage(text)}
            isSending={isSending}
            isListening={isListening}
            voiceNotice={voiceNotice}
            onToggleVoice={handleToggleVoice}
          />
        ) : (
          <StudyHub t={t} locale={locale} onAskTopic={handleAskTopic} />
        )}
      </main>
    </div>
  );
}
