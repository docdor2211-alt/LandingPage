import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import CardImage from "../common/CardImage";
import Link from "../../router/Link";
import { ROUTES } from "../../router/routes";

const ServiceCard = ({
  isDarkMode,
  title,
  description,
  image,
  imagePosition = "center",
  badge,
  perk,
  free,
}) => {
  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ${
        isDarkMode
          ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
          : "border-slate-200 bg-white shadow-2xs hover:border-sky-300 hover:shadow-md"
      }`}
    >
      {/* Clean Visual Header without overlapping overlays */}
      <div
        className={`aspect-[4/3] w-full overflow-hidden border-b ${
          isDarkMode
            ? "border-slate-800 bg-slate-800"
            : "border-slate-100 bg-slate-100"
        }`}
      >
        <CardImage
          src={image}
          alt={title}
          objectPosition={imagePosition}
          isDarkMode={isDarkMode}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Content Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {badge && (
            <span
              className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${
                free
                  ? isDarkMode
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : isDarkMode
                    ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                    : "border-sky-200 bg-sky-50 text-sky-700"
              }`}
            >
              {badge}
            </span>
          )}

          <h3
            className={`mt-3 text-lg sm:text-xl font-bold tracking-tight transition-colors ${
              isDarkMode
                ? "text-white group-hover:text-sky-400"
                : "text-slate-900 group-hover:text-sky-700"
            }`}
          >
            {title}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              isDarkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${
            isDarkMode ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${
              isDarkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            <Check size={14} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{perk}</span>
          </span>

          <Link
            to={`${ROUTES.CONTACT}?topic=package&package=${encodeURIComponent(title)}`}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              isDarkMode
                ? "border-slate-700 bg-slate-800 text-sky-400 hover:border-sky-500/50 hover:bg-slate-700"
                : "border-sky-200 bg-sky-50/70 text-sky-700 hover:border-sky-300 hover:bg-sky-100/70"
            }`}
          >
            <span>Book</span>
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ServiceCard;
