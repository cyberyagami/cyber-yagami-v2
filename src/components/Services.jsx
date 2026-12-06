import useScrollAnimation from "./useScrollAnimation";

const services = [
  {
    num: "01",
    title: "Frontend Development",
    desc: "Responsive, accessible interfaces built with React and Tailwind CSS.",
  },
  {
    num: "02",
    title: "Data Science",
    desc: "Data analysis and predictive modeling using Python and modern ML tools.",
  },
  {
    num: "03",
    title: "UI/UX Design",
    desc: "Clean editorial interfaces focused on usability and strong typography.",
  },
];

export default function Services() {
  const ref = useScrollAnimation();

  return (
    <section
      id="services"
      ref={ref}
      className="scroll-reveal bg-[#FDFDFD] py-20 px-6 md:py-32 md:px-12"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-12 uppercase">
          Services
        </h2>
        <ul className="space-y-1 divide-y divide-[#E5E7EB]">
          {services.map((service) => (
            <li
              key={service.num}
              className="py-6 pl-8 border-l-2 border-[#0284C7] last:pb-0 first:pt-0 relative"
            >
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
                <span
                  className="font-bebas text-[#0284C7] text-3xl md:text-4xl shrink-0 leading-none"
                >
                  {service.num}
                </span>
                <div className="flex-1">
                  <h3
                    className="font-inter text-[#0A192F] text-lg font-semibold tracking-tight"
                  >
                    {service.title}
                  </h3>
                  <p className="font-inter text-[#0A192F]/70 text-sm leading-relaxed mt-1">
                    {service.desc}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
