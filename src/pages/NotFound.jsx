import { ArrowLeft, ArrowRight, Compass, MessageCircle } from "lucide-react";
import Link from "../router/Link";
import { COMPANY_LINKS, ROUTES, SUPPORT_LINKS } from "../router/routes";

const NotFound = ({ isDarkMode }) => {
  return (
    <section
      className={`py-16 md:py-24 transition-colors ${
        isDarkMode ? "bg-[#060B17]" : "bg-slate-50/60"
      }`}
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div
          className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${
            isDarkMode
              ? "border-sky-500/20 bg-sky-500/10 text-sky-400"
              : "border-sky-100 bg-sky-50 text-sky-600"
          }`}
        >
          <Compass size={28} />
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          404 &bull; Page Not Found
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
          We couldn&apos;t find{" "}
          <span className={isDarkMode ? "text-sky-400" : "text-sky-600"}>that page</span>
        </h1>
        <p
          className={`mx-auto mt-3 max-w-lg text-sm sm:text-base leading-relaxed ${
            isDarkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          The link may have moved or been mistyped. Jump back to the homepage or choose one of our
          Company and Support pages below.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
          <Link
            to={ROUTES.CONTACT}
            className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
              isDarkMode
                ? "border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-600"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-2xs"
            }`}
          >
            <MessageCircle size={15} className="text-sky-600 dark:text-sky-400" />
            <span>Contact Support</span>
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-4 text-left">
          {[...COMPANY_LINKS, ...SUPPORT_LINKS].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`group rounded-2xl border p-4 transition ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900 hover:border-sky-500/40"
                  : "border-slate-200 bg-white shadow-2xs hover:border-sky-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-sm group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {item.label}
                </p>
                <ArrowRight
                  size={14}
                  className="shrink-0 text-sky-600 dark:text-sky-400 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5"
                />
              </div>
              <p className={`mt-1 text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NotFound;
