import profilePic from "../assets/PHOTO PROFILE.jpg";

export default function Hero() {
  return (
    <section className="relative bg-[#FDFDFD] dark:bg-[#0A192F] min-h-[75vh] py-8 px-6 md:py-16 md:px-12 overflow-hidden">
      {/* Subtle background grid */}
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

      {/* Subtle blue circle top-right */}
      <div
        className="absolute -top-24 -right-24 w-[600px] h-[600px] rounded-full bg-[#0284C7] opacity-5 blur-3xl z-0 pointer-events-none"
        aria-hidden="true"
      />
      {/* Subtle blue circle bottom-left */}
      <div
        className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full bg-[#0284C7] opacity-5 blur-3xl z-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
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
