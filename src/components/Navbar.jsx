import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Works", href: "/works" },
  { name: "Links", href: "/links" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#FDFDFD]/90 backdrop-blur-md border-b border-[#E5E7EB] px-6 py-4"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-1"
          aria-label="Cyber Yagami"
        >
          <span
            className="font-bebas text-[#0A192F] text-xl md:text-2xl tracking-tight hover:text-[#0284C7] transition-colors duration-300"
          >
            CYBER YAGAMI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="font-inter text-sm text-[#0A192F] hover:text-[#0284C7] transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="text-[#0A192F] hover:text-[#0284C7] transition-colors duration-300"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden absolute top-full left-0 right-0 border-t border-[#E5E7EB] bg-[#FDFDFD] py-4"
        >
          <div className="px-6 space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setOpen(false)}
                className="block font-inter text-sm text-[#0A192F] hover:text-[#0284C7] py-2.5 transition-colors duration-300"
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
