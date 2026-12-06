import useScrollAnimation from "./useScrollAnimation";

export default function Contact() {
  const ref = useScrollAnimation();

  return (
    <section
      id="contact"
      ref={ref}
      className="scroll-reveal bg-[#E0F2FE] py-20 px-6 md:py-32 md:px-12"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-bebas text-[#0A192F] text-4xl md:text-5xl tracking-tight mb-8 uppercase">
          Let's Talk
        </h2>
        <a
          href="mailto:your-email@example.com"
          className="inline-block bg-[#0284C7] text-[#FDFDFD] text-sm md:text-base font-inter font-medium px-6 py-3 rounded-sm hover:bg-[#0284C7]/90 transition-colors duration-300"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}
