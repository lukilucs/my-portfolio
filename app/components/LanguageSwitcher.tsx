import { useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import {
  LOCALE_STORAGE_KEY,
  localeFromPath,
  pathForLocale,
  type Locale,
} from "../lib/locale";

const LANGUAGES: ReadonlyArray<{ code: Locale; label: string }> = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
];

export function LanguageSwitcher() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const active = localeFromPath(pathname);
  const { t, i18n } = useTranslation(undefined, { lng: active });

  const select = (locale: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors (private mode, blocked storage, etc.).
    }
    // Keep the i18n instance in sync, then switch to the locale's URL.
    void i18n.changeLanguage(locale);
    navigate(pathForLocale(locale));
  };

  return (
    <div
      className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]"
      aria-label={t("meta.language")}
    >
      {LANGUAGES.map((lang, index) => {
        const isActive = active === lang.code;

        return (
          <span key={lang.code} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden className="text-rule">
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => select(lang.code)}
              aria-pressed={isActive}
              className={
                isActive
                  ? "text-green underline decoration-1 underline-offset-4"
                  : "text-green-muted transition-colors hover:text-green"
              }
            >
              {lang.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}
