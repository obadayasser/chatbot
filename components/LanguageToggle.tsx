import type { Locale } from "@/i18n/dictionaries";

interface LanguageToggleProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
}

const OPTIONS: { value: Locale; label: string }[] = [
  { value: "ar", label: "ع" },
  { value: "en", label: "EN" },
];

export default function LanguageToggle({ locale, onChange }: LanguageToggleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className="relative flex items-center rounded-full border-[1.5px] border-ink bg-sheet p-0.5"
    >
      {OPTIONS.map((opt) => {
        const active = opt.value === locale;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={`min-w-10 h-8 px-3 rounded-full text-sm font-semibold transition-colors ${
              opt.value === "en" ? "font-mono text-xs tracking-wider" : "font-display"
            } ${active ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
