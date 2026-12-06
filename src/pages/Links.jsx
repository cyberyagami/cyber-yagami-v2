import useScrollAnimation from "../components/useScrollAnimation";
import { ExternalLink, Mail } from "lucide-react";

const links = [
  { name: "YouTube", href: "https://youtube.com", external: true },
  { name: "TikTok", href: "https://tiktok.com", external: true },
  { name: "Instagram", href: "https://instagram.com", external: true },
  { name: "LinkedIn", href: "https://linkedin.com", external: true },
  { name: "GitHub", href: "https://github.com", external: true },
  { name: "Telegram", href: "https://t.me", external: true },
  { name: "Email", href: "mailto:cayberyagami@gmail.com", external: false },
];

export default function Links() {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref}
      className="scroll-reveal bg-[#FDFDFD] min-h-screen py-20 px-6 md:py-32 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-md mx-auto">
        <h2
          className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-2 uppercase"
        >
          My Links
        </h2>
        <p className="font-inter text-[#0A192F]/60 text-sm mb-12">
          Connect with me across platforms.
        </p>
        <div className="space-y-3">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 bg-[#FDFDFD] border border-[#E5E7EB] text-[#0A192F] font-inter text-base font-medium px-6 py-4 rounded-sm hover:bg-[#0284C7] hover:text-[#FDFDFD] transition-colors duration-300"
            >
              <div className="flex items-center gap-3">
                {link.name === "Email" ? <Mail size={18} /> : <ExternalLink size={18} />}
                <span>{link.name}</span>
              </div>
              <span className="text-xs text-[#0A192F]/40">&#8594;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
