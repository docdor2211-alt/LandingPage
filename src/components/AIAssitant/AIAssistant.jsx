import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, Cpu, ShieldCheck, Zap } from "lucide-react";
import { aiFeatures } from "./aiFeatures";
import FeatureCard from "./FeatureCard";
import robot from "../../assets/images/robot.png";
import Link from "../../router/Link";
import { ROUTES } from "../../router/routes";

const AIAssistant = ({ isDarkMode }) => {
  const [selectedId, setSelectedId] = useState(aiFeatures[0].id);

  const activeFeature =
    aiFeatures.find((item) => item.id === selectedId) || aiFeatures[0];

  return (
    <section
      id="ai-assistant"
      className={`scroll-mt-20 py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode ? "bg-[#060B17]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              isDarkMode
                ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                : "border-sky-200 bg-sky-50 text-sky-700"
            }`}
          >
            <Cpu size={13} className="shrink-0" />
            <span>AI Health Assistant</span>
          </span>

          <h2
            className={`mt-3.5 text-3xl font-extrabold tracking-tight sm:text-4xl ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Your Smart Healthcare Companion
          </h2>

          <p
            className={`mt-3 text-base leading-relaxed ${
              isDarkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Physician-reviewed AI tools that organize your symptoms, decode dense prescriptions,
            and explain lab results in plain language—tap any tool to preview.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Interactive Companion & Live Output Preview */}
          <div className="lg:col-span-5">
            <div
              className={`rounded-2xl border p-6 sm:p-7 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-slate-50/70 shadow-2xs"
              }`}
            >
              {/* Companion Header */}
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border p-1.5 ${
                    isDarkMode
                      ? "border-slate-700 bg-slate-800"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <img
                    src={robot}
                    alt="Docdor AI Health Companion"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                      isDarkMode
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    24/7 Active Guardrails
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold">Docdor Clinical AI</h3>
                  <p
                    className={`text-xs ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Instant response • Encrypted health context
                  </p>
                </div>
              </div>

              {/* Interactive Conversation Preview */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-5 space-y-3"
                >
                  <div
                    className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                      isDarkMode
                        ? "border-slate-800 bg-slate-800/70 text-slate-200"
                        : "border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      Patient Prompt • {activeFeature.title}
                    </p>
                    <p className="mt-1 font-medium leading-relaxed">
                      &ldquo;{activeFeature.samplePrompt}&rdquo;
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 text-xs sm:text-sm ${
                      isDarkMode
                        ? "border-sky-500/30 bg-sky-500/10 text-slate-200"
                        : "border-sky-200 bg-white text-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      <Zap size={12} />
                      <span>Structured Clinical Summary</span>
                    </div>
                    <p className="mt-1.5 leading-relaxed">
                      {activeFeature.sampleResponse}
                    </p>
                    <div
                      className={`mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] font-semibold ${
                        isDarkMode ? "border-sky-500/20" : "border-slate-100"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <CircleCheck size={13} />
                        {activeFeature.nextAction}
                      </span>
                      <Link
                        to={`${ROUTES.CONTACT}?topic=package&package=${encodeURIComponent(activeFeature.title)}`}
                        className="inline-flex items-center gap-1 text-sky-600 hover:underline dark:text-sky-400"
                      >
                        <span>Try with Care Team</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Safety Footer */}
              <div
                className={`mt-4 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[11px] ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-800/50 text-slate-400"
                    : "border-slate-200/80 bg-white text-slate-600"
                }`}
              >
                <ShieldCheck className="shrink-0 text-sky-600 dark:text-sky-400" size={14} />
                <span>
                  Reviewed by MD Triage Board. Informational support only—not an emergency diagnosis.
                </span>
              </div>
            </div>
          </div>

          {/* Right: 4 Feature Cards Grid */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {aiFeatures.map((feature) => (
              <FeatureCard
                key={feature.id}
                {...feature}
                isDarkMode={isDarkMode}
                isSelected={feature.id === selectedId}
                onSelect={() => setSelectedId(feature.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
