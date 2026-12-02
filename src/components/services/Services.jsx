import { useMemo, useState } from "react";
import { Stethoscope } from "lucide-react";
import ServiceCard from "./ServiceCard";
import { SERVICE_CATEGORIES, services } from "./servicesData";

const Services = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Services");

  const visibleServices = useMemo(() => {
    if (selectedCategory === "All Services") return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="services"
      className={`scroll-mt-20 border-b py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode
          ? "border-slate-800/80 bg-[#060B17]"
          : "border-slate-200/80 bg-slate-50/70"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                isDarkMode
                  ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                  : "border-sky-200 bg-sky-50 text-sky-700"
              }`}
            >
              <Stethoscope size={14} className="shrink-0 text-sky-600 dark:text-sky-400" />
              <span>Our Care Services</span>
            </span>

            <h2
              className={`mt-3.5 text-3xl font-extrabold tracking-tight sm:text-4xl ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Complete Healthcare Solutions
            </h2>

            <p
              className={`mt-3 text-base leading-relaxed ${
                isDarkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Everything your family needs in one connected experience—consultations,
              medicines, home lab tests, surgical care, and veterinary support.
            </p>
          </div>

          {/* Clean Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter care services"
            className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 self-start lg:self-auto ${
              isDarkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white shadow-2xs"
            }`}
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? isDarkMode
                        ? "bg-sky-600 text-white"
                        : "bg-slate-900 text-white shadow-2xs"
                      : isDarkMode
                        ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} {...service} isDarkMode={isDarkMode} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
