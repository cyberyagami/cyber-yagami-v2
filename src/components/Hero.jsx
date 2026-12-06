import profilePic from "../assets/PHOTO PROFILE.jpg";

export default function Hero() {
  return (
    <section className="relative bg-transparent min-h-screen flex flex-col justify-center items-center px-6 md:px-12 overflow-hidden">
      {/* Subtle background grid - behind everything */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" aria-hidden="true">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#0284C7"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Local stars floating around profile image */}
      <div className="absolute inset-0 z-[10] pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 60 + 20}%`,
              top: `${Math.random() * 60 + 20}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              backgroundColor: "#0284C7",
              opacity: Math.random() * 0.3 + 0.2,
              boxShadow: `0 0 ${Math.random() * 8 + 4}px #0284C7`,
              animation: `floatStar-${i} ${Math.random() * 10 + 5}s linear infinite`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          >
            <style dangerouslySetInnerHTML={{
              __html: `
                @keyframes floatStar-${i} {
                  0% { transform: translate(0, 0); opacity: 0.3; }
                  50% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 40}px); opacity: 0.8; }
                  100% { transform: translate(0, 0); opacity: 0.3; }
                }
              `,
            }} />
          </div>
        ))}
      </div>

      <div className="relative z-[20] flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
        <img
          src={profilePic}
          alt="Profile"
          className="w-[300px] h-[300px] rounded-full ring-2 ring-[#0284C7] ring-offset-4 shadow-md object-cover mb-12 animate-float"
        />
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#FACC15] pulse-dot" aria-hidden="true" />
          <span
            className="font-inter text-xs text-[#0A192F]/60 uppercase tracking-wider dark:text-[#FDFDFD]/60"
          >
            Available for work
          </span>
        </div>
        <h1
          className="font-bebas text-[#0A192F] text-6xl md:text-7xl leading-none tracking-tight mb-6 uppercase dark:text-[#FDFDFD]"
        >
          CYBER YAGAMI
        </h1>
        <div className="w-24 h-[2px] bg-[#FACC15] mb-10" />
        <p
          className="font-inter text-[#0A192F]/80 text-lg md:text-xl leading-relaxed max-w-md mx-auto dark:text-[#FDFDFD]/80"
        >
          Data Science Student @ USTHB &amp; Web Developer
        </p>
      </div>
    </section>
  );
}
