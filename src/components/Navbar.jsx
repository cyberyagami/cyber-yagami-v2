import { Link } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Works", href: "/works" },
  { name: "Links", href: "/links" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    const darkEnabled = saved === null ? false : saved === "true";
    setDark(darkEnabled);
    if (darkEnabled) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDark = () => {
    const newDark = !dark;
    setDark(newDark);
    localStorage.setItem("darkMode", String(newDark));
    if (newDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#FDFDFD]/90 backdrop-blur-md border-b border-[#E5E7EB] px-6 py-4 dark:bg-[#0A192F]/90 dark:border-gray-700 transition-colors duration-300"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-1"
          aria-label="Cyber Yagami"
        >
          <span
            className="font-bebas text-[#0A192F] text-xl md:text-2xl tracking-tight hover:text-[#0284C7] transition-colors duration-300 dark:text-[#FDFDFD]"
          >
            CYBER YAGAMI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="font-inter text-sm text-[#0A192F] hover:text-[#0284C7] transition-colors duration-300 dark:text-[#FDFDFD]/90 dark:hover:text-[#0284C7]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleDark}
            className="p-2 rounded-sm hover:bg-[#E5E7EB] dark:hover:bg-gray-700 transition-colors duration-300"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={20} strokeWidth={2} /> : <Moon size={20} strokeWidth={2} />}
          </button>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden text-[#0A192F] hover:text-[#0284C7] transition-colors duration-300 dark:text-[#FDFDFD] dark:hover:text-[#0284C7]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden absolute top-full left-0 right-0 border-t border-[#E5E7EB] bg-[#FDFDFD] py-4 dark:border-gray-700 dark:bg-[#0A192F] transition-colors duration-300"
        >
          <div className="px-6 space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setOpen(false)}
                className="block font-inter text-sm text-[#0A192F] hover:text-[#0284C7] py-2.5 transition-colors duration-300 dark:text-[#FDFDFD]/90 dark:hover:text-[#0284C7]"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
