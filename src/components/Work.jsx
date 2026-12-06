import proj1 from "../../../assets/projetsave1/PHOTOPROJET11.png";
import proj2 from "../../../assets/projetsave2/PHOTOPROJET21.png";
import { ArrowUpRight } from "lucide-react";
import useScrollAnimation from "./useScrollAnimation";

const projects = [
  {
    num: "01",
    title: "LinearMath",
    link: "https://linearmath.vercel.app/#hero",
    image: proj1,
  },
  {
    num: "02",
    title: "Cyber Yagami V1",
    link: "https://yagami-portfolio.vercel.app/",
    image: proj2,
  },
];

export default function Work() {
  const ref = useScrollAnimation();

  return (
    <section
      id="work"
      ref={ref}
      className="scroll-reveal bg-[#FDFDFD] py-20 px-6 md:py-32 md:px-12"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-14 uppercase">
          Work
        </h2>
        <div className="space-y-20">
          {projects.map((project) => (
            <div
              key={project.num}
              className="group relative border-b border-[#E5E7EB] pb-12 last:border-0 last:pb-0"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 mb-6">
                <span
                  className="font-bebas text-[#0284C7] text-2xl md:text-3xl shrink-0 leading-none"
                >
                  {project.num}
                </span>
                <div className="flex-1">
                  <h3
                    className="font-inter text-[#0A192F] text-lg md:text-xl font-semibold tracking-tight"
                  >
                    {project.title}
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-inter text-[#0284C7] text-sm font-medium hover:text-[#0284C7]/90 transition-colors duration-300 mt-2"
                  >
                    View project
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </a>
                </div>
              </div>
              <div className="md:pl-28">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto rounded-sm border border-[#E5E7EB] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
