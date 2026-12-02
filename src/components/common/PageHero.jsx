import { motion } from "framer-motion";
import { ChevronRight, CircleCheck, House, ShieldCheck } from "lucide-react";
import heroDocImg from "../../assets/images/hero-doctor.jpg";
import Link from "../../router/Link";
import { ROUTES } from "../../router/routes";
import CardImage from "./CardImage";

const DEFAULT_VISUAL = {
  image: heroDocImg,
  alt: "Docdor verified medical specialist",
  objectPosition: "50% 16%",
  badge: "NMC Verified Panel",
  eyebrow: "Docdor Care Network",
  title: "Trusted Clinical Guidance",
  statValue: "24/7",
  statLabel: "Care Access",
};

const HeroVisualShowcase = ({ visual, isDarkMode }) => {
  const data = { ...DEFAULT_VISUAL, ...visual };

  return (
    <div className="mx-auto w-full max-w-md lg:max-w-none">
      <div
        className={`group overflow-hidden rounded-2xl border transition-colors ${
          isDarkMode
            ? "border-slate-800 bg-slate-900 shadow-lg shadow-black/30"
            : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <div
          className={`h-44 sm:h-48 lg:h-[200px] w-full overflow-hidden border-b ${
            isDarkMode
              ? "border-slate-800 bg-slate-800"
              : "border-slate-100 bg-slate-100"
          }`}
        >
          <CardImage
            src={data.image}
            alt={data.alt}
            objectPosition={data.objectPosition || "center"}
            loading="eager"
            isDarkMode={isDarkMode}
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                {data.eyebrow}
              </span>
              {data.badge && (
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                    isDarkMode
                      ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                      : "border-sky-200 bg-sky-50 text-sky-700"
                  }`}
                >
                  <ShieldCheck size={11} className="shrink-0" />
                  <span>{data.badge}</span>
                </span>
              )}
            </div>
            <p
              className={`mt-1 truncate text-sm sm:text-[15px] font-bold ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              {data.title}
            </p>
          </div>

          {data.statValue && (
            <div
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-right ${
                isDarkMode
                  ? "border-slate-800 bg-slate-800/70"
                  : "border-slate-200/80 bg-slate-50"
              }`}
            >
              <p
                className={`text-xs sm:text-sm font-extrabold tabular-nums ${
                  isDarkMode ? "text-emerald-400" : "text-emerald-700"
                }`}
              >
                {data.statValue}
              </p>
              {data.statLabel && (
                <p
                  className={`text-[10px] font-medium ${
                    isDarkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {data.statLabel}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PageHero = ({
  isDarkMode,
  badge,
  badgeIcon: BadgeIcon = ShieldCheck,
  title,
  highlight,
  subtitle,
  breadcrumbGroup,
  currentPage,
  children,
  trustItems,
  visual,
  rightContent,
}) => {
  return (
    <section
      className={`border-b transition-colors duration-300 ${
        isDarkMode
          ? "border-slate-800 bg-[#060B17]"
          : "border-slate-200/80 bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Navigation, Heading, Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <nav aria-label="Breadcrumb" className="mb-3.5">
              <div
                className={`inline-flex flex-wrap items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900 text-slate-400"
                    : "border-slate-200 bg-slate-50 text-slate-600"
                }`}
              >
                <Link
                  to={ROUTES.HOME}
                  className={`inline-flex items-center gap-1.5 rounded px-1 py-0.5 transition-colors ${
                    isDarkMode ? "hover:text-sky-300" : "hover:text-sky-700"
                  }`}
                >
                  <House size={12} />
                  <span>Home</span>
                </Link>
                {breadcrumbGroup && (
                  <>
                    <ChevronRight size={12} className="opacity-45" />
                    <span>{breadcrumbGroup}</span>
                  </>
                )}
                <ChevronRight size={12} className="opacity-45" />
                <span
                  className={`font-semibold ${
                    isDarkMode ? "text-sky-300" : "text-sky-700"
                  }`}
                >
                  {currentPage}
                </span>
              </div>
            </nav>

            {badge && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${
                  isDarkMode
                    ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                    : "border-sky-200 bg-sky-50 text-sky-700"
                }`}
              >
                {BadgeIcon && <BadgeIcon size={12} className="shrink-0" />}
                <span>{badge}</span>
              </span>
            )}

            <h1
              className={`mt-3.5 text-3xl font-extrabold leading-[1.14] tracking-tight sm:text-4xl lg:text-[2.65rem] ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              {title}{" "}
              {highlight && (
                <span className={isDarkMode ? "text-sky-400" : "text-sky-600"}>
                  {highlight}
                </span>
              )}
            </h1>

            {subtitle && (
              <p
                className={`mt-3 max-w-xl text-sm sm:text-base leading-relaxed ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {subtitle}
              </p>
            )}

            {children && <div className="mt-5">{children}</div>}

            {trustItems?.length > 0 && (
              <div
                className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 ${
                  isDarkMode ? "border-slate-800" : "border-slate-100"
                }`}
              >
                {trustItems.map((item) => (
                  <span
                    key={item}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      isDarkMode ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    <CircleCheck size={13} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            {rightContent || <HeroVisualShowcase visual={visual} isDarkMode={isDarkMode} />}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
