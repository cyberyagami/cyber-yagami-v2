import { Link } from "react-router-dom";

export default function BackButton({ className } = {}) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 font-inter text-[#0A192F]/60 dark:text-[#FDFDFD]/60 text-sm hover:text-[#0284C7] dark:hover:text-[#0284C7] transition-colors duration-300 ${className || ""}`}
    >
      ← Back to Home
    </Link>
  );
}
