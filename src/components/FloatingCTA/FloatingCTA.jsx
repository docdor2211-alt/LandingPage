import { FiVideo } from "react-icons/fi";
import Link from "../../router/Link";
import { useRouter } from "../../router/routerContext";
import { ROUTES } from "../../router/routes";

const FloatingCTA = ({ isDarkMode }) => {
  const { pathname } = useRouter();

  if (pathname === ROUTES.CONTACT) {
    return null;
  }

  return (
    <Link
      to={`${ROUTES.CONTACT}?topic=package`}
      aria-label="Book Instant Video Consultation"
      className={`hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold shadow-md transition-colors print:hidden ${
        isDarkMode
          ? "bg-sky-600 text-white hover:bg-sky-500"
          : "bg-slate-900 text-white hover:bg-slate-800"
      }`}
    >
      <FiVideo size={15} className="text-sky-300" />
      <span>Consult a Doctor</span>
    </Link>
  );
};

export default FloatingCTA;
