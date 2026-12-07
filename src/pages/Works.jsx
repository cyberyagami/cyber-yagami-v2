import React from "react";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import useScrollAnimation from "../components/useScrollAnimation";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import proj1a from "../assets/projetsave1/PHOTOPROJET11.png";
import proj1b from "../assets/projetsave1/PHOTOPROJET12.png";
import proj1c from "../assets/projetsave1/PHOTOPROJET13.png";
import proj1d from "../assets/projetsave1/PHOTOPROJET14.png";
import proj1e from "../assets/projetsave1/PHOTOPROJET15.png";
import proj1f from "../assets/projetsave1/PHOTOPROJET16.png";
import proj2a from "../assets/projetsave2/PHOTOPROJET21.png";
import proj2b from "../assets/projetsave2/PHOTOPROJET22.png";
import proj2c from "../assets/projetsave2/PHOTOPROJET23.png";
import proj2d from "../assets/projetsave2/PHOTOPROJET24.png";
import proj2e from "../assets/projetsave2/PHOTOPROJET25.png";

const projects = [
  {
    num: "01",
    title: "LinearMath",
    link: "https://linearmath.vercel.app/#hero",
    images: [proj1a, proj1b, proj1c, proj1d, proj1e, proj1f],
  },
  {
    num: "02",
    title: "Cyber Yagami V1",
    link: "https://yagami-portfolio.vercel.app/",
    images: [proj2a, proj2b, proj2c, proj2d, proj2e],
  },
];

export default function Works() {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref}
      className="scroll-reveal bg-transparent min-h-screen py-20 px-6 md:py-32 md:px-12 relative overflow-hidden"
    >
      <BackButton className="mb-8" />
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-14 uppercase"
        >
          Works
        </h2>
        <div className="space-y-12">
          {projects.map((project) => (
            <ProjectCard key={project.num} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  return (
    <div
      className="border border-[#E5E7EB] dark:border-gray-700 p-1 rounded-xl relative overflow-hidden group"
    >
      <span
        className="absolute top-4 left-4 z-10 font-bebas text-[#0284C7] text-xl leading-none"
      >
        {project.num}
      </span>

      {/* Carousel Gallery */}
      <div className="aspect-video bg-[#0A192F] rounded-lg overflow-hidden relative mb-4">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {project.images.map((img, idx) => (
            <div key={idx} className="w-full flex-shrink-0">
              <img
                src={img}
                alt={`${project.title} ${idx + 1}`}
                className="w-full h-auto object-cover max-h-[400px] mx-auto"
              />
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {project.images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? "bg-[#0284C7]"
                  : "bg-[#E5E7EB]/50 dark:bg-gray-700/50"
              }`}
            />
          ))}
        </div>

        {/* Prev/Next Arrows */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1))}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 dark:bg-[#0A192F]/80 text-[#0A192F] dark:text-white p-2 rounded-full hover:bg-white dark:hover:bg-white/90 transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={16} strokeWidth={2} />
        </button>
        <button
          onClick={() => setCurrentIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1))}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 dark:bg-[#0A192F]/80 text-[#0A192F] dark:text-white p-2 rounded-full hover:bg-white dark:hover:bg-white/90 transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="px-2">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 mb-4">
          <h3
            className="font-inter text-[#0A192F] text-lg font-semibold tracking-tight dark:text-[#FDFDFD]"
          >
            {project.title}
          </h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-inter text-[#0284C7] text-sm font-medium hover:text-[#0284C7]/90 transition-colors duration-300 mt-2 md:mt-0"
          >
            Live Preview <ArrowUpRight size={16} strokeWidth={2} />
          </a>
        </div>
      </div>
    </div>
  );
}
