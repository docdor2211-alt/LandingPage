import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FlaskConical,
  HeartPulse,
  Pill,
  Stethoscope,
} from "lucide-react";
import { useRouter } from "../../router/routerContext";
import { ROUTES } from "../../router/routes";

const OFFER_ICONS = {
  lab: FlaskConical,
  consult: Stethoscope,
  medicine: Pill,
  careplan: HeartPulse,
};

const HighlightCard = ({
  isDarkMode,
  badge,
  code,
  title,
  subtitle,
  detail,
  illustrationKey,
  button,
  topBarColor,
  badgeStyleLight,
  badgeStyleDark,
  iconStyleLight,
  iconStyleDark,
  onOpenCarePlan,
}) => {
  const { navigate } = useRouter();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const Icon = OFFER_ICONS[illustrationKey] || HeartPulse;

  const handleActionClick = () => {
    if (illustrationKey === "careplan" && onOpenCarePlan) {
      onOpenCarePlan();
      return;
    }
    navigate(`${ROUTES.CONTACT}?topic=package&package=${encodeURIComponent(title)}`);
  };

  const handleCopyCode = () => {
    if (!code) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group relative flex min-h-[272px] flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
        isDarkMode
          ? "border-slate-800 bg-slate-900 text-slate-100 hover:border-sky-500/40"
          : "border-slate-200 bg-white text-slate-900 shadow-2xs hover:border-sky-300 hover:shadow-md"
      }`}
    >
      {/* Subtle 3px Clinical Category Accent Bar */}
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] ${topBarColor || "bg-sky-600"}`} />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                isDarkMode ? iconStyleDark : iconStyleLight
              }`}
            >
              <Icon size={18} />
            </span>
            <span
              className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
                isDarkMode ? badgeStyleDark : badgeStyleLight
              }`}
            >
              {badge || "LIMITED OFFER"}
            </span>
          </div>

          {code && (
            <button
              type="button"
              onClick={handleCopyCode}
              title={`Copy promo code ${code}`}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold tracking-wide transition cursor-pointer ${
                copied
                  ? isDarkMode
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : isDarkMode
                    ? "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <span>{copied ? "Copied" : code}</span>
              {copied ? <Check size={12} /> : <Copy size={12} className="opacity-70" />}
            </button>
          )}
        </div>

        <h3
          className={`mt-5 text-2xl sm:text-[1.65rem] font-extrabold tracking-tight ${
            isDarkMode ? "text-white" : "text-slate-900"
          }`}
        >
          {title}
        </h3>

        <p
          className={`mt-1 text-sm sm:text-base font-semibold ${
            isDarkMode ? "text-sky-400" : "text-sky-700"
          }`}
        >
          {subtitle}
        </p>

        {detail && (
          <p
            className={`mt-2.5 max-w-lg text-sm leading-relaxed ${
              isDarkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {detail}
          </p>
        )}
      </div>

      <div
        className={`mt-6 flex items-center justify-between gap-4 border-t pt-4 ${
          isDarkMode ? "border-slate-800" : "border-slate-100"
        }`}
      >
        <button
          type="button"
          onClick={handleActionClick}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
            isDarkMode
              ? "bg-sky-600 text-white hover:bg-sky-500"
              : "bg-slate-900 text-white hover:bg-slate-800"
          }`}
        >
          <span>{button}</span>
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </button>

        {code && (
          <span
            className={`hidden sm:inline text-xs ${
              isDarkMode ? "text-slate-500" : "text-slate-400"
            }`}
          >
            Apply code at checkout
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default HighlightCard;
