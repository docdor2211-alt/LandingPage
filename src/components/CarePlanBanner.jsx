import { ArrowRight, Check, Heart } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { CARE_PLAN_DETAILS } from "../data/siteData";

const CarePlanBanner = ({ isDarkMode, onOpenCarePlan, onOpenDownload }) => {
  return (
    <section
      className={`border-t py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode
          ? "border-slate-800/80 bg-[#060B17]"
          : "border-slate-200/80 bg-slate-50/70"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          className={`rounded-2xl border p-7 sm:p-10 lg:p-12 ${
            isDarkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                  isDarkMode
                    ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                    : "border-sky-200 bg-sky-50 text-sky-700"
                }`}
              >
                <Heart size={13} className="shrink-0" />
                <span>{CARE_PLAN_DETAILS.name} &bull; Family Coverage</span>
              </span>

              <h2
                className={`mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
                  isDarkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Priority Consultations &amp; 20% Lab Savings for Your Whole Family
              </h2>

              <p
                className={`mt-3 max-w-2xl text-sm sm:text-base leading-relaxed ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Cover up to 4 family members under one membership starting at{" "}
                <strong className={isDarkMode ? "text-white" : "text-slate-900"}>
                  ₹2,499/year
                </strong>
                —including unlimited AI report insights, free GP video consults, and zero
                pharmacy delivery fees.
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {CARE_PLAN_DETAILS.benefits.slice(0, 4).map((benefit) => (
                  <div
                    key={benefit}
                    className={`flex items-start gap-2 text-xs sm:text-sm ${
                      isDarkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                        isDarkMode
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      <Check size={12} />
                    </span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`lg:col-span-5 flex flex-col gap-4 rounded-2xl border p-6 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-800/60"
                  : "border-slate-200 bg-slate-50/80"
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    Annual Family Plan
                  </p>
                  <p
                    className={`mt-1 text-3xl font-extrabold tabular-nums ${
                      isDarkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    ₹2,499{" "}
                    <span
                      className={`text-xs font-normal ${
                        isDarkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      / year
                    </span>
                  </p>
                </div>
                <span
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    isDarkMode
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  }`}
                >
                  Save 30%
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenCarePlan}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
              >
                <span>Compare Care Plan Options</span>
                <ArrowRight size={16} />
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDownload && onOpenDownload("ios")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    isDarkMode
                      ? "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <FaApple size={15} />
                  <span>App Store</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDownload && onOpenDownload("android")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    isDarkMode
                      ? "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <FaGooglePlay size={13} className="text-sky-600 dark:text-sky-400" />
                  <span>Google Play</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarePlanBanner;
