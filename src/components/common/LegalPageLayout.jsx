import { useEffect, useState } from "react";
import { ArrowRight, Calendar, FileText, Printer } from "lucide-react";
import PageHero from "./PageHero";
import Link from "../../router/Link";
import { ROUTES } from "../../router/routes";

const LegalPageLayout = ({
  isDarkMode,
  badge,
  badgeIcon,
  title,
  highlight,
  subtitle,
  currentPage,
  effectiveDate = "November 10, 2026",
  version = "Version 2.4",
  heroVisual,
  trustItems,
  heroAction,
  summaryCards = [],
  sections = [],
  topBanner,
  children,
}) => {
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id || "");

  useEffect(() => {
    if (!sections.length) return;

    const handleScroll = () => {
      const offset = 150;
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const relatedPolicies = [
    { label: "Privacy Policy", to: ROUTES.PRIVACY_POLICY },
    { label: "Terms & Conditions", to: ROUTES.TERMS_CONDITIONS },
    { label: "Refund Policy", to: ROUTES.REFUND_POLICY },
    { label: "Help Center", to: ROUTES.HELP_CENTER },
  ].filter((item) => item.label !== currentPage);

  return (
    <div className={isDarkMode ? "bg-[#060B17]" : "bg-slate-50/60"}>
      <PageHero
        isDarkMode={isDarkMode}
        badge={badge}
        badgeIcon={badgeIcon}
        title={title}
        highlight={highlight}
        subtitle={subtitle}
        breadcrumbGroup="Support"
        currentPage={currentPage}
        visual={heroVisual}
        trustItems={trustItems}
      >
        <div className="flex flex-col gap-3.5">
          <div className="print:hidden flex flex-wrap items-center gap-3">
            {heroAction}
            <button
              type="button"
              onClick={() => window.print()}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                heroAction
                  ? isDarkMode
                    ? "border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600"
                    : "border border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
                  : "bg-sky-600 text-white hover:bg-sky-700 shadow-2xs"
              }`}
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900 text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              <Calendar size={12} className="text-sky-600 dark:text-sky-400" />
              Effective: {effectiveDate}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium tabular-nums ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900 text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              <FileText size={12} className="text-sky-600 dark:text-sky-400" />
              {version}
            </span>
          </div>
        </div>
      </PageHero>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {summaryCards.length > 0 && (
          <div className="mb-10 grid gap-5 md:grid-cols-3">
            {summaryCards.map((card) => (
              <div
                key={card.title}
                className={`rounded-2xl border p-6 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white shadow-2xs"
                }`}
              >
                <div
                  className={`mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                    isDarkMode
                      ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                      : "border-sky-100 bg-sky-50 text-sky-600"
                  }`}
                >
                  {card.icon}
                </div>
                <h2 className="text-base font-bold">{card.title}</h2>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    isDarkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {topBanner && <div className="mb-10">{topBanner}</div>}

        <div className="grid gap-8 lg:grid-cols-12 print:block items-start">
          {/* Table of Contents */}
          <aside className="print:hidden lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div
              className={`rounded-2xl border p-5 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white shadow-2xs"
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                On This Page
              </p>
              <ul className="mt-4 space-y-1">
                {sections.map((section, idx) => {
                  const active = activeSectionId === section.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition cursor-pointer ${
                          active
                            ? isDarkMode
                              ? "bg-sky-500/15 text-sky-300 font-semibold"
                              : "bg-sky-50 text-sky-700 font-semibold"
                            : isDarkMode
                              ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span
                          className={`text-xs tabular-nums ${
                            active ? "text-sky-600 dark:text-sky-400 font-bold" : "opacity-60"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate flex-1">{section.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div
              className={`rounded-2xl border p-5 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white shadow-2xs"
              }`}
            >
              <p className="font-bold text-sm">Have questions about this policy?</p>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  isDarkMode ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Our compliance and patient support specialists respond within 24 hours.
              </p>
              <Link
                to={`${ROUTES.CONTACT}?topic=policy`}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-700"
              >
                <span>Contact Support</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Main Document Body */}
          <div className="lg:col-span-8 lg:print:col-span-12 space-y-5">
            {children}

            {sections.map((section, idx) => (
              <article
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 rounded-2xl border p-6 sm:p-8 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white shadow-2xs"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold tabular-nums ${
                      isDarkMode
                        ? "border-sky-500/30 bg-sky-500/10 text-sky-400"
                        : "border-sky-200 bg-sky-50 text-sky-700"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{section.title}</h2>
                </div>

                <div
                  className={`mt-4 space-y-3 text-sm sm:text-base leading-7 ${
                    isDarkMode ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {section.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-3 space-y-2.5 pl-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}

            {/* Cross-links to related policies */}
            <div
              className={`print:hidden rounded-2xl border p-6 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white shadow-2xs"
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Related Support &amp; Policies
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {relatedPolicies.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`group flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                      isDarkMode
                        ? "border-slate-800 bg-slate-800/60 text-slate-200 hover:border-sky-500/50"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300 hover:bg-sky-50/50"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      size={15}
                      className="text-sky-600 dark:text-sky-400 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPageLayout;
