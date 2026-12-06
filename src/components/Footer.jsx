export default function Footer() {
  return (
    <footer className="bg-[#0A192F] text-white overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-12">
          {/* Left Column: Channels */}
          <div>
            <h3 className="font-bebas text-[#E0F2FE] text-3xl md:text-4xl tracking-tight mb-6 uppercase">
              Channels
            </h3>
            <ul className="space-y-3">
              {[
                { name: "INSTAGRAM", link: "https://instagram.com" },
                { name: "GITHUB", link: "https://github.com" },
                { name: "LINKEDIN", link: "https://linkedin.com" },
                { name: "TELEGRAM", link: "https://t.me" },
                { name: "EMAIL", link: "mailto:cayberyagami@gmail.com" },
              ].map((channel) => (
                <li key={channel.name}>
                  <a
                    href={channel.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-inter text-[#E0F2FE]/80 text-base hover:text-white transition-colors duration-300 flex items-center gap-2"
                  >
                    {channel.name} <span className="text-[#0284C7]">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Location & Info */}
          <div>
            <h3 className="font-bebas text-[#E0F2FE] text-3xl md:text-4xl tracking-tight mb-4 uppercase">
              Algiers, Algeria
            </h3>
            <p className="font-inter text-[#E0F2FE]/70 text-lg leading-relaxed">
              Designed and developed by Cyber Yagami. Open for data science,
              web development, and design collaborations worldwide.
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-[#1A365D]/50 pt-8">
          <p className="font-inter text-[#1A365D]/50 text-xs tracking-widest uppercase text-center">
            © 2026 CYBER YAGAMI. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      {/* Giant watermark typography */}
      <div
        className="absolute bottom-0 left-0 -z-10 opacity-5 pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-bebas text-[15vw] text-white/5 tracking-widest uppercase whitespace-nowrap">
          YAGAMI
        </span>
      </div>
    </footer>
  );
}
