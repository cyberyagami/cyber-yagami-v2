import useScrollAnimation from "./useScrollAnimation";

export default function About() {
  const ref = useScrollAnimation();

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-reveal bg-[#FDFDFD] py-20 px-6 md:py-32 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="max-w-[600px]">
            <h2 className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-8 uppercase">
              About
            </h2>
            <p className="font-inter text-[#0A192F]/90 text-lg md:text-xl leading-relaxed mb-6">
              I am a Data Science student at USTHB and a self-taught Web
              Developer. My work sits at the intersection of data and design —
              turning complex information into clear, usable digital
              experiences.
            </p>
            <p className="font-inter text-[#0A192F]/90 text-lg md:text-xl leading-relaxed mb-6">
              With a foundation in statistical analysis and a growing command of
              modern frontend tooling, I build interfaces that are performant,
              accessible, and rooted in strong typography and whitespace.
            </p>
            <p className="font-inter text-[#0A192F]/90 text-lg md:text-xl leading-relaxed">
              I am currently available for freelance work and open to
              collaborating on meaningful projects.
            </p>
          </div>

          {/* Right column: subtle balance element (skill chips) */}
          <div className="hidden md:block flex flex-col gap-4 pt-8">
            <div className="border border-[#E5E7EB] bg-[#FDFDFD] p-6 rounded-sm">
              <h3 className="font-inter text-[#0A192F] text-xs uppercase tracking-widest mb-4">
                Focus areas
              </h3>
              <ul className="space-y-3">
                {[
                  "Data Analysis & Visualization",
                  "Machine Learning Fundamentals",
                  "Frontend Development",
                  "UI/UX Design",
                ].map((skill, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" aria-hidden="true" />
                    <span className="font-inter text-[#0A192F]/80 text-sm">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
