import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  Clock,
  ShieldCheck,
  Star,
  Users,
  Video,
} from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import heroDocImg from "../assets/images/hero-doctor.jpg";
import CardImage from "./common/CardImage";
import Link from "../router/Link";
import { ROUTES } from "../router/routes";

const HERO_METRICS = [
  { value: "50K+", label: "Patients Served", icon: Users },
  { value: "500+", label: "NMC Doctors", icon: ShieldCheck },
  { value: "10 min", label: "Avg. Video Connect", icon: Clock },
];

const Hero = ({ isDarkMode, onOpenDownload }) => {
  const handleExploreServices = () => {
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className={`relative border-b transition-colors duration-300 ${
        isDarkMode
          ? "border-slate-800 bg-[#060B17]"
          : "border-slate-200/80 bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline, Actions & Clinical Metrics */}
          <motion.div
            className="lg:col-span-7 text-center lg:text-left"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="flex justify-center lg:justify-start">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                  isDarkMode
                    ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                    : "border-sky-200 bg-sky-50 text-sky-700"
                }`}
              >
                <ShieldCheck size={14} className="shrink-0 text-sky-600 dark:text-sky-400" />
                <span>NMC-Verified Doctors &bull; 24/7 Care</span>
              </span>
            </div>

            <h1
              className={`mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem] ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Your Complete{" "}
              <span className={isDarkMode ? "text-sky-400" : "text-sky-600"}>
                Healthcare Ecosystem
              </span>{" "}
              In One App.
            </h1>

            <p
              className={`mx-auto lg:mx-0 mt-5 max-w-2xl text-base sm:text-lg leading-relaxed ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Book instant video or clinic consultations, order verified medicines in 60 minutes,
              schedule NABL home lab tests, and get physician-reviewed AI health guidance—all in one
              calm, private place.
            </p>

            {/* Primary & App Store Actions */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to={`${ROUTES.CONTACT}?topic=package`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-700"
              >
                <Video size={17} />
                <span>Book Consultation</span>
                <ArrowRight size={15} />
              </Link>

              <button
                type="button"
                onClick={() => onOpenDownload && onOpenDownload("ios")}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm transition cursor-pointer ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-900 text-white hover:border-slate-600 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                <FaApple size={20} className="shrink-0" />
                <div className="text-left leading-tight">
                  <p
                    className={`text-[10px] font-medium uppercase tracking-wider ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Download on
                  </p>
                  <p className="font-bold text-xs sm:text-sm">App Store</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenDownload && onOpenDownload("android")}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm transition cursor-pointer ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-900 text-white hover:border-slate-600 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                <FaGooglePlay size={16} className="shrink-0 text-sky-600 dark:text-sky-400" />
                <div className="text-left leading-tight">
                  <p
                    className={`text-[10px] font-medium uppercase tracking-wider ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Get it on
                  </p>
                  <p className="font-bold text-xs sm:text-sm">Google Play</p>
                </div>
              </button>
            </div>

            <div className="mt-5 flex items-center justify-center lg:justify-start">
              <button
                type="button"
                onClick={handleExploreServices}
                className={`group inline-flex items-center gap-1.5 text-sm font-semibold transition cursor-pointer ${
                  isDarkMode
                    ? "text-sky-400 hover:text-sky-300"
                    : "text-sky-700 hover:text-sky-800"
                }`}
              >
                <span>Explore all 6 care services</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Clean Clinical Trust Metrics */}
            <div
              className={`mt-9 grid grid-cols-3 divide-x rounded-2xl border max-w-xl mx-auto lg:mx-0 ${
                isDarkMode
                  ? "divide-slate-800 border-slate-800 bg-slate-900/60"
                  : "divide-slate-200 border-slate-200 bg-slate-50/70"
              }`}
            >
              {HERO_METRICS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="p-3.5 sm:p-4 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-lg sm:text-2xl font-extrabold tabular-nums ${
                          isDarkMode ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {item.value}
                      </span>
                      <Icon
                        size={16}
                        className="hidden sm:block shrink-0 text-sky-600 dark:text-sky-400"
                      />
                    </div>
                    <p
                      className={`mt-1 text-[11px] sm:text-xs font-medium ${
                        isDarkMode ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Clean Realistic Clinician Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
          >
            <div
              className={`w-full max-w-md overflow-hidden rounded-2xl border transition-colors ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900 shadow-lg shadow-black/30"
                  : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              {/* Unobstructed Portrait Frame */}
              <div
                className={`h-64 sm:h-72 w-full overflow-hidden border-b ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-800"
                    : "border-slate-100 bg-slate-100"
                }`}
              >
                <CardImage
                  src={heroDocImg}
                  alt="Docdor verified medical specialist"
                  objectPosition="50% 14%"
                  loading="eager"
                  isDarkMode={isDarkMode}
                />
              </div>

              {/* Structured Clinical Details */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={`text-base font-bold ${
                        isDarkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Dr. Aarav Deshmukh
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        isDarkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      MBBS, MD &bull; Internal Medicine &amp; Primary Care
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                      isDarkMode
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    <BadgeCheck size={13} />
                    <span>NMC Verified</span>
                  </span>
                </div>

                {/* Availability & Verified Rating */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div
                    className={`rounded-xl border p-3 ${
                      isDarkMode
                        ? "border-slate-800 bg-slate-800/60"
                        : "border-slate-200/80 bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <Clock size={12} className="text-sky-600 dark:text-sky-400" />
                      <span>Next Video Slot</span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm font-bold tabular-nums ${
                        isDarkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Today, 8 mins
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-3 ${
                      isDarkMode
                        ? "border-slate-800 bg-slate-800/60"
                        : "border-slate-200/80 bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      <span>Patient Rating</span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm font-bold tabular-nums ${
                        isDarkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      4.9 / 5.0{" "}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        (12.4K+)
                      </span>
                    </p>
                  </div>
                </div>

                <Link
                  to={`${ROUTES.CONTACT}?topic=package`}
                  className={`mt-4 flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                    isDarkMode
                      ? "border-slate-700 bg-slate-800 text-slate-100 hover:border-sky-500/50"
                      : "border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300 hover:bg-sky-50/60 hover:text-sky-800"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={15} className="text-sky-600 dark:text-sky-400" />
                    <span>Schedule Video or Clinic Visit</span>
                  </span>
                  <ArrowRight size={15} className="text-sky-600 dark:text-sky-400" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
