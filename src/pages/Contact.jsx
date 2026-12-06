import BackButton from "../components/BackButton";
import useScrollAnimation from "../components/useScrollAnimation";
import { ExternalLink, Mail } from "lucide-react";

export default function Contact() {
  const ref = useScrollAnimation();

  const contactLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/cayber-yagami-131824454/", external: true },
    { name: "Email", href: "mailto:cayberyagami@gmail.com", external: false },
  ];

  return (
    <section
      ref={ref}
      className="scroll-reveal bg-transparent min-h-screen py-20 px-6 md:py-32 md:px-12 text-center relative overflow-hidden backdrop-blur-sm bg-[#E0F2FE]/30 dark:bg-[#0A192F]/30 border border-[#E5E7EB]/30 dark:border-gray-700/30"
    >
      <BackButton className="mb-8" />
      <div className="max-w-2xl mx-auto">
        <h2
          className="font-bebas text-[#0A192F] text-4xl md:text-5xl tracking-tight mb-6 uppercase dark:text-[#FDFDFD]"
        >
          Have a project in mind?
        </h2>
        <p className="font-inter text-[#0A192F]/70 text-lg mb-12 dark:text-[#FDFDFD]/80">
          Let's talk.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {contactLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#0284C7] text-[#FDFDFD] font-inter text-sm md:text-base font-medium px-8 py-3.5 rounded-sm hover:bg-[#0284C7]/90 transition-colors duration-300 min-w-[200px]"
            >
              {link.name === "Email" ? <Mail size={18} /> : <ExternalLink size={18} />}
              {link.name}
            </a>
          ))}
        </div>
        <p className="font-inter text-[#0A192F]/50 text-sm mt-10 dark:text-[#FDFDFD]/50">
          © 2026 Cyber Yagami. All rights reserved.
        </p>
      </div>
    </section>
  );
}
