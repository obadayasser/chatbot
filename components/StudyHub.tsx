"use client";

import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiChevronDown, FiStar } from "react-icons/fi";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { COURSE_TOPICS, type StudyTopic } from "@/data/eBusinessKnowledge";

interface StudyHubProps {
  t: Dictionary;
  locale: Locale;
  onAskTopic: (topic: StudyTopic) => void;
}

// One accent per lecture card: a hard shadow colour and a readable text tone.
const ACCENTS = [
  { shadow: "var(--color-pen)", text: "var(--color-pen)", wash: "var(--color-pen-wash)" },
  { shadow: "var(--color-margin)", text: "var(--color-margin)", wash: "var(--color-margin-wash)" },
  { shadow: "var(--color-marker)", text: "#8a6400", wash: "var(--color-marker-soft)" },
  { shadow: "var(--color-sage)", text: "var(--color-sage)", wash: "#dfe8dc" },
];

export default function StudyHub({ t, locale, onAskTopic }: StudyHubProps) {
  const [openQuizIds, setOpenQuizIds] = useState<Record<string, boolean>>({});

  return (
    <section className="space-y-8 lg:space-y-10">
      {/* Hero */}
      <div className="grid gap-6 lg:grid-cols-12 items-end border-b-[1.5px] border-ink pb-6">
        <div className="lg:col-span-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-margin">
            {t.courseBadge}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold leading-tight">
            <span className="marker">{t.studyTitle}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-soft">
            {t.studySubtitle}
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-6xl font-semibold leading-none text-pen">
              {String(COURSE_TOPICS.length).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
              {t.lecturesCount}
            </span>
          </div>
        </div>
      </div>

      {/* Index cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {COURSE_TOPICS.map((topic, index) => {
          const accent = ACCENTS[index % ACCENTS.length];
          const ar = locale === "ar";
          const title = ar ? topic.titleAr : topic.titleEn;
          const summary = ar ? topic.summaryAr : topic.summaryEn;
          const points = ar ? topic.keyPointsAr : topic.keyPointsEn;
          const comparison = ar ? topic.comparisonAr : topic.comparisonEn;
          const question = ar ? topic.quizQuestionAr : topic.quizQuestionEn;
          const answer = ar ? topic.quizAnswerAr : topic.quizAnswerEn;
          const isQuizOpen = Boolean(openQuizIds[topic.id]);
          const lectureNo = topic.lectureNumber.replace(/\D+/g, "") || String(index + 1);

          return (
            <article
              key={topic.id}
              style={{ boxShadow: `7px 7px 0 0 ${accent.shadow}`, animationDelay: `${index * 70}ms` }}
              className="animate-rise relative flex flex-col overflow-hidden rounded-[1.4rem] border-[1.5px] border-ink bg-sheet"
            >
              {/* Card head */}
              <div className="flex items-start justify-between gap-4 px-6 pt-6">
                <div className="flex items-start gap-4 min-w-0">
                  <span
                    className="font-display text-5xl font-semibold leading-[0.85]"
                    style={{ color: accent.text }}
                  >
                    {lectureNo.padStart(2, "0")}
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-faint">
                      {topic.lectureNumber}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-semibold leading-snug">{title}</h3>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-5 px-6 pt-4 pb-6">
                <p className="text-sm leading-[1.85] text-ink-soft">{summary}</p>

                <div>
                  <p className="mb-2.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-faint">
                    {t.keyTakeaways}
                  </p>
                  <ul className="space-y-2.5">
                    {points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink">
                        <span
                          className="mt-0.5 grid h-[1.1rem] w-[1.1rem] shrink-0 place-items-center rounded-full"
                          style={{ backgroundColor: accent.wash, color: accent.text }}
                        >
                          <FiCheck className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exam margin-note */}
                <div className="relative -rotate-[0.6deg] rounded-lg border-[1.5px] border-dashed border-ink/40 bg-marker-soft px-4 py-3.5">
                  <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink">
                    <FiStar className="h-3.5 w-3.5 fill-marker text-ink" />
                    {t.examComparison}
                  </p>
                  <p className="text-[0.85rem] leading-relaxed text-ink">{comparison}</p>
                </div>

                {/* Practice */}
                <div className="mt-auto space-y-3 border-t border-dashed border-rule pt-4">
                  <p className="text-sm font-semibold leading-relaxed text-ink">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-margin me-2">
                      {t.practiceQuestion}
                    </span>
                    {question}
                  </p>

                  {isQuizOpen && (
                    <p className="animate-rise rounded-xl border-s-[3px] border-pen bg-pen-wash/70 px-4 py-3 text-[0.85rem] leading-relaxed text-ink">
                      {answer}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      aria-expanded={isQuizOpen}
                      onClick={() =>
                        setOpenQuizIds((prev) => ({ ...prev, [topic.id]: !prev[topic.id] }))
                      }
                      className="flex items-center gap-1.5 text-sm font-medium text-pen hover:text-pen-bright"
                    >
                      <FiChevronDown
                        className={`h-4 w-4 transition-transform ${isQuizOpen ? "rotate-180" : ""}`}
                      />
                      <span>{isQuizOpen ? t.hideAnswer : t.showAnswer}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onAskTopic(topic)}
                      className="shadow-press flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-sheet px-4 py-2 text-xs font-semibold text-ink"
                    >
                      <span>{t.askAboutTopic}</span>
                      <FiArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
