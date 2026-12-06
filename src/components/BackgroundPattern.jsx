export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Subtle continuous dot-grid pattern across entire background */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(#0284C7 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* MASSIVE faint circle outline — top right (Home page accent) */}
      <div
        className="absolute -top-1/3 -right-1/3 w-[600px] h-[600px] border border-[#0284C7]/30 rounded-full opacity-10"
        aria-hidden="true"
      />

      {/* Faint triangle outline — bottom left */}
      <div className="absolute bottom-0 left-0 opacity-10" aria-hidden="true">
        <svg
          width="400"
          height="400"
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
        >
          <polygon
            points="200,20 400,380 0,380"
            fill="none"
            stroke="#0284C7"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* Thin diagonal accent lines — bottom right */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-5" aria-hidden="true">
        <svg
          width="500"
          height="500"
          viewBox="0 0 500 500"
          preserveAspectRatio="none"
        >
          <line
            x1="0"
            y1="0"
            x2="500"
            y2="500"
            stroke="#0284C7"
            strokeWidth="1"
            opacity="0.4"
          />
          <line
            x1="500"
            y1="0"
            x2="0"
            y2="500"
            stroke="#0284C7"
            strokeWidth="1"
            opacity="0.4"
          />
        </svg>
      </div>
    </div>
  );
}
