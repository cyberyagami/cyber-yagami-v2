export default function GeometricBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Large faint circle — top right */}
      <div
        className="absolute -top-24 -right-24 w-[700px] h-[700px] rounded-full bg-[#0284C7] opacity-[0.04] blur-[80px]"
        aria-hidden="true"
      />
      {/* Large faint circle — bottom left */}
      <div
        className="absolute -bottom-20 -left-20 w-[600px] h-[600px] rounded-full bg-[#0284C7] opacity-[0.03] blur-[70px]"
        aria-hidden="true"
      />
      {/* Subtle dot-grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="dotGrid"
              x="0"
              y="0"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="#0284C7" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#dotGrid)" />
        </svg>
      </div>

      {/* Thin intersecting diagonal lines — bottom right */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-[0.02]" aria-hidden="true">
        <svg
          width="400"
          height="400"
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
        >
          <line
            x1="0"
            y1="0"
            x2="400"
            y2="400"
            stroke="#0284C7"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="400"
            y1="0"
            x2="0"
            y2="400"
            stroke="#0284C7"
            strokeWidth="1"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Faint yellow circle accent — center left */}
      <div
        className="absolute -top-40 left-[-10%] w-[500px] h-[500px] rounded-full bg-[#FACC15] opacity-[0.02] blur-[60px]"
        aria-hidden="true"
      />
    </div>
  );
}
