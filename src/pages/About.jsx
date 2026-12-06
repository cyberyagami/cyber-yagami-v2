import BackButton from "../components/BackButton";
import useScrollAnimation from "../components/useScrollAnimation";

export default function About() {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref}
      className="scroll-reveal bg-[#FDFDFD] dark:bg-[#0A192F] min-h-screen py-20 px-6 md:py-32 md:px-12 relative overflow-hidden"
    >
      <BackButton className="mb-8" />
      <div className="max-w-2xl mx-auto">
        <h2
          className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-10 uppercase"
        >
          About
        </h2>
        <p className="font-inter text-[#0A192F]/90 text-lg md:text-xl leading-relaxed mb-8 dark:text-[#FDFDFD]/90">
          I am a Data Science student at USTHB and a self-taught Web Developer.
          My work sits at the intersection of data and design — turning complex
          information into clear, usable digital experiences.
        </p>
        <p className="font-inter text-[#0A192F]/90 text-lg md:text-xl leading-relaxed mb-8 dark:text-[#FDFDFD]/90">
          With a foundation in statistical analysis and a growing command of
          modern frontend tooling, I build interfaces that are performant,
          accessible, and rooted in strong typography and whitespace.
        </p>
        <p className="font-inter text-[#0A192F]/90 text-lg md:text-xl leading-relaxed dark:text-[#FDFDFD]/90">
          I am currently available for freelance work and open to collaborating
          on meaningful projects.
        </p>
      </div>
    </section>
  );
}
