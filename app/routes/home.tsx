import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import type { Route } from "./+types/home";
import { calculateAge } from "../lib/age";
import {
  absoluteUrl,
  LOCALE_STORAGE_KEY,
  localeFromPath,
  pathForLocale,
  SITE_NAME,
} from "../lib/locale";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { ProjectCard, type Project } from "../components/ProjectCard";
import en from "../i18n/en.json";
import es from "../i18n/es.json";

// Replace these placeholders with your real links when you're ready.
const GITHUB_URL = "https://github.com/lukilucs";
const LINKEDIN_URL = "https://linkedin.com/in/lucasgarciarubio";
const EMAIL = "lucasreloj13@gmail.com";
const PORTFOLIO_REPO_URL = "https://github.com/lukilucs/my-portfolio";

const SEO_RESOURCES = { en, es };

export function meta({ location }: Route.MetaArgs) {
  const locale = localeFromPath(location.pathname);
  const copy = SEO_RESOURCES[locale];

  const canonical = absoluteUrl(pathForLocale(locale));
  const enUrl = absoluteUrl("/");
  const esUrl = absoluteUrl("/es");

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${enUrl}#person`,
    name: SITE_NAME,
    jobTitle: copy.meta.role,
    url: canonical,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
    knowsLanguage: ["es", "en"],
    address: {
      "@type": "PostalAddress",
      addressCountry: "ES",
    },
  };

  return [
    { title: copy.seo.title },
    { name: "description", content: copy.seo.description },
    { tagName: "link", rel: "canonical", href: canonical },
    { tagName: "link", rel: "alternate", hreflang: "en", href: enUrl },
    { tagName: "link", rel: "alternate", hreflang: "es", href: esUrl },
    { tagName: "link", rel: "alternate", hreflang: "x-default", href: enUrl },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: copy.seo.title },
    { property: "og:description", content: copy.seo.description },
    { property: "og:url", content: canonical },
    { property: "og:locale", content: locale === "es" ? "es_ES" : "en_US" },
    {
      property: "og:locale:alternate",
      content: locale === "es" ? "en_US" : "es_ES",
    },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: copy.seo.title },
    { name: "twitter:description", content: copy.seo.description },
    { "script:ld+json": person },
  ];
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="inline-flex items-baseline gap-4 box-decoration-clone bg-green px-2 py-0.5 text-cream">
      <span className="font-mono text-[11px] tracking-[0.2em] text-cream/60">
        {index}
      </span>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream">
        {label}
      </h2>
    </div>
  );
}

type ContactLinkProps = {
  href: string;
  label: string;
  icon: string;
  download?: boolean;
};

function ContactLink({ href, label, icon, download }: ContactLinkProps) {
  const externalProps = download
    ? { download: "" }
    : { target: "_blank", rel: "noreferrer" };

  return (
    <a
      href={href}
      {...externalProps}
      className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-green"
    >
      <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-green">
        {label}
      </span>
      <span
        aria-hidden
        className="text-green-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        {icon}
      </span>
    </a>
  );
}

export default function Home() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const locale = localeFromPath(pathname);
  const { t } = useTranslation(undefined, { lng: locale });

  const age = calculateAge();
  const year = new Date().getFullYear();

  // Auto-detect on the English root: send Spanish browsers to /es unless the
  // visitor has already made an explicit language choice.
  useEffect(() => {
    if (locale !== "en") return;

    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      // Ignore storage errors (private mode, blocked storage, etc.).
    }

    if (stored) {
      if (stored === "es") navigate("/es", { replace: true });
      return;
    }

    const browserLang = (
      navigator.languages?.[0] ??
      navigator.language ??
      ""
    ).toLowerCase();

    if (browserLang.startsWith("es")) {
      navigate("/es", { replace: true });
    }
  }, [locale, navigate]);

  const projects = Object.entries(
    t("projects.items", { returnObjects: true }) as Record<string, Project>,
  ).map(([id, project]) => ({ id, ...project }));

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="mx-auto w-full max-w-5xl px-6 sm:px-10">
          <header className="flex items-center justify-between border-b border-rule py-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-green">
              {t("meta.role")}
            </span>
            <LanguageSwitcher />
          </header>

          {/* Hero */}
          <section className="pt-12 pb-12 sm:pt-16 sm:pb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-green-muted">
              {t("meta.location")}
            </p>

            <h1 className="mt-5 text-[clamp(2.75rem,11vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
              <span className="box-decoration-clone bg-green px-2 text-cream">
                Lucas García
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
              {t("hero.tagline")}
            </p>

            <nav className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ContactLink
                href={GITHUB_URL}
                label={t("hero.links.github")}
                icon="↗"
              />
              <ContactLink
                href={LINKEDIN_URL}
                label={t("hero.links.linkedin")}
                icon="↗"
              />
              <ContactLink
                href={`mailto:${EMAIL}`}
                label={t("hero.links.mail")}
                icon="↗"
              />
              <ContactLink
                href={`/cv-${locale}.pdf`}
                label={t("hero.links.cv")}
                icon="↓"
                download
              />
            </nav>
          </section>

          {/* About */}
          <section className="border-t border-rule py-10 sm:py-14">
            <SectionLabel index="01" label={t("about.label")} />

            <div className="mt-6 grid gap-6 sm:grid-cols-12">
              <div className="hidden sm:col-span-2 sm:block" />
              <div className=" text-base leading-relaxed text-ink/80 sm:col-span-9">
                <p>{t("about.intro", { age })}</p>
                <p className="text-green">{t("about.go")}</p>
                <p>{t("about.languages")}</p>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="border-t border-rule py-10 sm:py-14">
            <SectionLabel index="02" label={t("projects.label")} />

            <div className="mt-8">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </section>

          {/* Education & experience */}
          <section className="border-t border-rule py-10 sm:py-14">
            <SectionLabel index="03" label={t("experience.label")} />

            <div className="mt-6 grid gap-6 sm:grid-cols-12">
              <div className="hidden sm:col-span-2 sm:block" />
              <div className="sm:col-span-9">
                <p className="max-w-2xl text-base leading-relaxed text-ink/80">
                  {t("experience.text")}
                </p>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-b border-green pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-green transition-colors hover:text-green-soft"
                >
                  {t("experience.cta")}
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-rule">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5 sm:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green-muted">
            © {year} Lucas García
          </p>
          <a
            href={PORTFOLIO_REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="Source code on GitHub"
            className="text-green transition-colors hover:text-green-soft"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
              className="h-5 w-5"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
