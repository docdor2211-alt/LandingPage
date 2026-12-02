import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Calendar,
  FileText,
  Lock,
  ShieldCheck,
  Truck,
  Video,
} from "lucide-react";
import Link from "../router/Link";
import { ROUTES } from "../router/routes";

const ASSURANCES = [
  {
    title: "NMC-Verified Doctors",
    desc: "Strict credential & license checks",
    icon: ShieldCheck,
  },
  {
    title: "NABL Partner Labs",
    desc: "Sterile home sample collection",
    icon: Activity,
  },
  {
    title: "60-Min Pharmacy",
    desc: "Pharmacist-checked dispatch",
    icon: Truck,
  },
  {
    title: "Encrypted Health Vault",
    desc: "AES-256 private records",
    icon: Lock,
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Describe Symptoms or Pick Care",
    description:
      "Select a specialty consultation, diagnostic panel, or chat with our AI Health Assistant to organize symptoms first.",
    icon: Calendar,
  },
  {
    step: "02",
    title: "Consult a Specialist in Minutes",
    description:
      "Join an HD video visit in under 10 minutes or confirm a priority in-clinic slot near your neighborhood.",
    icon: Video,
  },
  {
    step: "03",
    title: "Instant Rx, Labs & Delivery",
    description:
      "Receive a signed digital prescription with one-tap medicine delivery and home phlebotomy follow-ups.",
    icon: FileText,
  },
];

const HowItWorks = ({ isDarkMode }) => {
  return (
    <section
      className={`border-b py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode
          ? "border-slate-800/80 bg-[#060B17]"
          : "border-slate-200/80 bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Clinical Assurance Bar */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ASSURANCES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3.5 rounded-2xl border p-4 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-slate-50/70"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    isDarkMode
                      ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                      : "border-sky-100 bg-sky-50 text-sky-600"
                  }`}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p
                    className={`text-xs ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Step Patient Flow */}
        <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              How Docdor Works
            </span>
            <h2
              className={`mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              From Symptom to Relief in 3 Calm Steps
            </h2>
          </div>
          <Link
            to={`${ROUTES.CONTACT}?topic=package`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
          >
            <span>Start a consultation</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {JOURNEY_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.28, delay: idx * 0.06 }}
                className={`rounded-2xl border p-6 sm:p-7 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
                    : "border-slate-200 bg-slate-50/50 hover:border-sky-300 hover:bg-white shadow-2xs"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isDarkMode
                        ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                        : "border-sky-100 bg-sky-50 text-sky-600"
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <span
                    className={`text-2xl font-extrabold tabular-nums ${
                      isDarkMode ? "text-slate-700" : "text-slate-200"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDarkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
