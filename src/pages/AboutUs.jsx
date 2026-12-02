import { motion } from "framer-motion";
import {
  FiActivity,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiClock,
  FiHeart,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { BadgeCheck, GraduationCap, MapPin, Stethoscope } from "lucide-react";
import CardImage from "../components/common/CardImage";
import PageHero from "../components/common/PageHero";
import Link from "../router/Link";
import { ROUTES } from "../router/routes";
import { COMPANY_MILESTONES, LEADERSHIP_TEAM } from "../data/siteData";
import heroDoc from "../assets/images/hero-doctor.jpg";

const IMPACT_STATS = [
  {
    label: "Patients Served",
    sub: "Verified video & clinic visits",
    value: "50K+",
    icon: FiUsers,
  },
  {
    label: "Verified Doctors",
    sub: "NMC-registered specialists",
    value: "500+",
    icon: FiAward,
  },
  {
    label: "Partner NABL Labs",
    sub: "ISO & cold-chain compliant",
    value: "120+",
    icon: FiActivity,
  },
  {
    label: "Clinical & AI Support",
    sub: "24/7 triage & care coordination",
    value: "24/7",
    icon: FiClock,
  },
];

const CORE_VALUES = [
  {
    title: "Clinical Trust First",
    description:
      "Every physician on Docdor undergoes strict credential verification, and every AI insight is reviewed against physician-authored safety guardrails.",
    icon: FiShield,
  },
  {
    title: "Connected Continuity",
    description:
      "Your consultations, e-prescriptions, lab results, and pharmacy orders live seamlessly in one place—no fragmented records or repeated forms.",
    icon: FiActivity,
  },
  {
    title: "Compassionate Access",
    description:
      "Whether it is a 2 AM pediatric question or a scheduled specialist follow-up, care should feel calm, clear, and transparent in pricing.",
    icon: FiHeart,
  },
  {
    title: "Privacy by Architecture",
    description:
      "Medical records belong solely to you. We protect health data with TLS 1.3 + AES-256 encryption and never monetize patient records for ads.",
    icon: FiCheckCircle,
  },
];

const AboutUs = ({ isDarkMode }) => {
  const pillBadgeClass = isDarkMode
    ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
    : "border-sky-200 bg-sky-50 text-sky-700";

  return (
    <div>
      <PageHero
        isDarkMode={isDarkMode}
        badge="ABOUT DOCDOR"
        badgeIcon={FiHeart}
        title="Reimagining Everyday"
        highlight="Healthcare Around Patients"
        subtitle="Docdor brings verified doctors, NABL diagnostic labs, doorstep pharmacies, and physician-reviewed AI assistance into one calm, trusted digital health ecosystem."
        breadcrumbGroup="Company"
        currentPage="About Us"
        visual={{
          image: heroDoc,
          alt: "Docdor senior physician consulting",
          objectPosition: "50% 16%",
          badge: "NMC Verified Panel",
          eyebrow: "Patient Satisfaction",
          title: "4.9 / 5.0 Verified Rating",
          statValue: "500+",
          statLabel: "Clinicians",
        }}
        trustItems={[
          "Founded in Indore (2022)",
          "50K+ Patients Served",
          "120+ NABL Partner Labs",
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to={ROUTES.CAREERS}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            <span>Join Our Team</span>
            <FiArrowRight />
          </Link>
          <Link
            to={ROUTES.CONTACT}
            className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
              isDarkMode
                ? "border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-600"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
            }`}
          >
            <span>Partner or Contact Us</span>
          </Link>
        </div>
      </PageHero>

      {/* Impact Metrics */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: idx * 0.05 }}
                className={`rounded-2xl border p-6 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
                    : "border-slate-200 bg-white shadow-2xs hover:border-sky-300"
                }`}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                    isDarkMode
                      ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                      : "border-sky-100 bg-sky-50 text-sky-600"
                  }`}
                >
                  <Icon size={19} />
                </div>
                <p className="mt-4 text-3xl font-extrabold tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-bold">{stat.label}</p>
                <p className={`mt-0.5 text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  {stat.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className={`border-y py-14 md:py-16 transition-colors ${
          isDarkMode
            ? "border-slate-800/80 bg-slate-900/40"
            : "border-slate-200/80 bg-slate-50/70"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`rounded-2xl border p-7 sm:p-8 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white shadow-2xs"
              }`}
            >
              <div className="h-1 w-14 rounded-full bg-sky-600 mb-5" />
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${pillBadgeClass}`}
              >
                Our Mission
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-snug">
                Make timely, trustworthy medical care effortless for every household.
              </h2>
              <p
                className={`mt-3 text-sm sm:text-base leading-7 ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Too often, families juggle disconnected apps for finding a specialist, booking a morning blood draw, verifying prescriptions, and deciphering complicated lab reports. Docdor unifies the entire care journey—so preventive checkups and urgent guidance happen without confusion.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 }}
              className={`rounded-2xl border p-7 sm:p-8 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white shadow-2xs"
              }`}
            >
              <div className="h-1 w-14 rounded-full bg-emerald-600 mb-5" />
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                  isDarkMode
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                }`}
              >
                Our Vision
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-snug">
                Proactive, AI-supported wellness guided by real clinicians.
              </h2>
              <p
                className={`mt-3 text-sm sm:text-base leading-7 ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Technology works best in healthcare when it strengthens the doctor-patient relationship rather than replacing it. Our physician-reviewed AI tools empower patients with clear daily answers while routing clinical decisions straight to licensed specialists.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-18">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${pillBadgeClass}`}
          >
            Our Standards
          </span>
          <h2 className="mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Built Around Patient{" "}
            <span className={isDarkMode ? "text-sky-400" : "text-sky-600"}>
              Safety &amp; Clarity
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CORE_VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className={`rounded-2xl border p-6 sm:p-7 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
                    : "border-slate-200 bg-white shadow-2xs hover:border-sky-300"
                }`}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                    isDarkMode
                      ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
                      : "border-sky-100 bg-sky-50 text-sky-600"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-bold">{val.title}</h3>
                <p
                  className={`mt-2 text-sm sm:text-base leading-7 ${
                    isDarkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {val.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Medical Board & Leadership */}
      <section
        id="leadership"
        className={`border-y py-16 md:py-20 transition-colors scroll-mt-24 ${
          isDarkMode
            ? "border-slate-800/80 bg-slate-900/40"
            : "border-slate-200/80 bg-slate-50/70"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${pillBadgeClass}`}
              >
                <Stethoscope size={13} className="shrink-0 text-sky-600 dark:text-sky-400" />
                <span>Medical Advisory &amp; Leadership</span>
              </span>
              <h2 className="mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Guided by Experienced Physicians
              </h2>
              <p
                className={`mt-2 max-w-2xl text-sm sm:text-base ${
                  isDarkMode ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Every consultation protocol, diagnostic partner, and patient safety guardrail is
                supervised by licensed medical specialists.
              </p>
            </div>
            <Link
              to={ROUTES.BLOG}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
            >
              <span>Read articles by our doctors</span>
              <FiArrowRight />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {LEADERSHIP_TEAM.map((member) => (
              <motion.article
                key={member.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
                    : "border-slate-200 bg-white shadow-2xs hover:border-sky-300 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div
                      className={`h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border ${
                        isDarkMode
                          ? "border-slate-800 bg-slate-800"
                          : "border-slate-200/80 bg-slate-100"
                      }`}
                    >
                      <CardImage
                        src={member.image}
                        alt={member.name}
                        objectPosition={member.imagePosition || "center"}
                        isDarkMode={isDarkMode}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isDarkMode
                            ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                            : "border-sky-200 bg-sky-50 text-sky-700"
                        }`}
                      >
                        <BadgeCheck size={12} className="shrink-0" />
                        <span>{member.badge}</span>
                      </span>

                      <h3
                        className={`mt-2 text-lg sm:text-xl font-bold leading-snug ${
                          isDarkMode ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {member.name}
                      </h3>

                      <p
                        className={`mt-0.5 text-xs sm:text-sm font-semibold ${
                          isDarkMode ? "text-sky-400" : "text-sky-700"
                        }`}
                      >
                        {member.role}
                      </p>

                      <p
                        className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium ${
                          isDarkMode ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        <GraduationCap size={14} className="shrink-0 opacity-80" />
                        <span>{member.specialty}</span>
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isDarkMode ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {member.bio}
                  </p>
                </div>

                <div
                  className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs ${
                    isDarkMode ? "border-slate-800" : "border-slate-100"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 font-medium ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    <MapPin size={13} className="shrink-0 text-sky-600 dark:text-sky-400" />
                    <span>{member.city || "NMC Verified"}</span>
                  </span>

                  <Link
                    to={`${ROUTES.CONTACT}?topic=package`}
                    className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                      isDarkMode
                        ? "text-sky-400 hover:text-sky-300"
                        : "text-sky-700 hover:text-sky-800"
                    }`}
                  >
                    <span>Consult Care Team</span>
                    <FiArrowRight size={13} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-18">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${pillBadgeClass}`}
          >
            Our Journey
          </span>
          <h2 className="mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight">
            From Indore Clinic Roots to Multi-City Care
          </h2>
        </div>

        <div className="relative mt-10">
          {/* Desktop timeline connector */}
          <div
            className={`pointer-events-none absolute left-8 right-8 top-9 hidden h-px lg:block ${
              isDarkMode ? "bg-slate-800" : "bg-slate-200"
            }`}
          />
          <div className="relative z-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY_MILESTONES.map((step, idx) => (
              <div
                key={step.year}
                className={`rounded-2xl border p-6 transition-colors ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
                    : "border-slate-200 bg-white shadow-2xs hover:border-sky-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-lg bg-sky-600 px-3 py-1 text-xs sm:text-sm font-bold tabular-nums text-white">
                    {step.year}
                  </span>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isDarkMode ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDarkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div
          className={`mt-14 rounded-2xl border p-8 sm:p-10 md:flex md:items-center md:justify-between gap-8 ${
            isDarkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Connected Care Starts Here
            </span>
            <h3
              className={`mt-2 text-2xl sm:text-3xl font-extrabold ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Ready to experience connected care?
            </h3>
            <p
              className={`mt-2 max-w-xl text-sm sm:text-base ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Explore open clinical and engineering roles, browse our Help Center, or speak directly with our Indore care team.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex flex-wrap gap-3 shrink-0">
            <Link
              to={ROUTES.HELP_CENTER}
              className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                isDarkMode
                  ? "border-slate-700 bg-slate-800 text-slate-100 hover:border-slate-600"
                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-2xs"
              }`}
            >
              Help Center
            </Link>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              <span>Contact Us</span>
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
