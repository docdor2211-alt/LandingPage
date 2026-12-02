import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FeatureCard = ({
  isDarkMode,
  title,
  badge,
  description,
  icon: Icon,
  iconBg,
  isSelected,
  onSelect,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={`group w-full rounded-2xl border p-6 text-left transition-all duration-200 cursor-pointer ${
        isSelected
          ? isDarkMode
            ? "border-sky-500 bg-slate-900 ring-2 ring-sky-500/20"
            : "border-sky-600 bg-white ring-2 ring-sky-600/15 shadow-sm"
          : isDarkMode
            ? "border-slate-800 bg-slate-900 hover:border-slate-700"
            : "border-slate-200 bg-white hover:border-sky-300 shadow-2xs"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          {Icon && <Icon size={20} />}
        </div>

        <span
          className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${
            isSelected
              ? isDarkMode
                ? "border-sky-500/40 bg-sky-500/20 text-sky-300"
                : "border-sky-200 bg-sky-50 text-sky-700"
              : isDarkMode
                ? "border-slate-700 bg-slate-800 text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-600"
          }`}
        >
          {badge}
        </span>
      </div>

      <h3
        className={`mt-4 text-lg font-bold tracking-tight ${
          isDarkMode ? "text-white" : "text-slate-900"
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

      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
        <span>{isSelected ? "Previewing live example" : "Preview example"}</span>
        <ArrowRight
          size={14}
          className={`transition-transform ${
            isSelected ? "translate-x-0.5" : "group-hover:translate-x-0.5"
          }`}
        />
      </div>
    </motion.button>
  );
};

export default FeatureCard;
