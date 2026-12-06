import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import useScrollAnimation from "../components/useScrollAnimation";
import proj1 from "../assets/projetsave1/PHOTOPROJET11.png";
import proj2 from "../assets/projetsave2/PHOTOPROJET21.png";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const services = [
  { num: "01", title: "Frontend Development", desc: "Responsive, accessible interfaces." },
  { num: "02", title: "Data Science", desc: "Data analysis and predictive modeling." },
  { num: "03", title: "UI/UX Design", desc: "Clean editorial interfaces focused on typography." },
];

const socials = [
  { name: "YouTube", link: "https://www.youtube.com/channel/UC8GHD2NXyBYgiSMrcJ9WFWg" },
  { name: "TikTok", link: "https://tiktok.com" },
  { name: "Instagram", link: "https://www.instagram.com/cayberyagami/" },
];

const featured = [
  { num: "01", title: "LinearMath", link: "https://linearmath.vercel.app/#hero", image: proj1 },
  { num: "02", title: "Cyber Yagami V1", link: "https://yagami-portfolio.vercel.app/", image: proj2 },
];

export default function Home() {
  const ref = useScrollAnimation();

  return (
    <main
      ref={ref}
      className="scroll-reveal bg-transparent min-h-screen py-8 px-6 md:py-16 md:px-12 relative overflow-hidden"
    >
      {/* Hero Section */}
      <Hero />

      {/* Services Preview */}
      <section id="services-preview" className="py-20 px-6 md:py-32 backdrop-blur-sm bg-white/30 dark:bg-[#0A192F]/30 border border-[#E5E7EB]/30 dark:border-gray-700/30 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-12 uppercase"
          >
            Skills
          </h2>
          <ul className="space-y-1 divide-y divide-[#E5E7EB]">
            {services.map((service) => (
              <li key={service.num} className="py-5 pl-8 border-l-2 border-[#0284C7] last:pb-0 first:pt-0 relative">
                <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
                  <span
                    className="font-bebas text-[#0284C7] text-3xl shrink-0 leading-none"
                  >
                    {service.num}
                  </span>
                  <div className="flex-1">
                    <h3
                      className="font-inter text-[#0A192F] text-lg font-semibold tracking-tight dark:text-[#FDFDFD]"
                    >
                      {service.title}
                    </h3>
                    <p className="font-inter text-[#0A192F]/70 text-sm leading-relaxed mt-1 dark:text-[#FDFDFD]/80">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Social Media Box */}
      <section className="bg-[#E0F2FE]/40 dark:bg-[#0A192F]/40 py-20 px-6 md:py-32 backdrop-blur-md border border-[#E5E7EB]/30 dark:border-gray-700/30 relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="font-bebas text-[#0A192F] text-3xl md:text-4xl tracking-tight mb-6 dark:text-[#FDFDFD]"
          >
            We create content about Tech &amp; AI.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {socials
              .filter((social) => social.link)
              .map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#FDFDFD] dark:bg-[#1A365D] border border-[#E5E7EB] dark:border-gray-600 text-[#0A192F] font-inter text-sm md:text-base font-medium px-6 py-3.5 rounded-sm hover:bg-[#0284C7] hover:text-[#FDFDFD] transition-colors duration-300 min-w-[200px] dark:text-[#FDFDFD] dark:hover:text-[#FDFDFD]"
              >
                <ExternalLink size={18} />
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section id="featured-works" className="py-20 px-6 md:py-32 relative overflow-hidden backdrop-blur-sm bg-white/20 dark:bg-[#0A192F]/20 border border-[#E5E7EB]/20 dark:border-gray-700/20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <h2
              className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-4 md:mb-0 uppercase"
            >
              Featured Works
            </h2>
            <Link
              to="/works"
              className="font-inter text-[#0284C7] text-sm font-medium hover:underline transition-colors duration-300"
            >
              View All Works <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featured.map((project) => (
              <div
                key={project.num}
                className="border border-[#E5E7EB] dark:border-gray-700 p-6 rounded-sm flex flex-col gap-4 hover:border-[#0284C7] transition-colors duration-300"
              >
                <span
                  className="font-bebas text-[#0284C7] text-xl leading-none"
                >
                  {project.num}
                </span>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover rounded-sm"
                />
                <h3
                  className="font-inter text-[#0A192F] text-lg font-semibold tracking-tight dark:text-[#FDFDFD]"
                >
                  {project.title}
                </h3>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-inter text-[#0284C7] text-xs font-medium hover:text-[#0284C7]/90 transition-colors duration-300"
                >
                  View project <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 px-6 md:py-32 md:px-12 text-center dark:bg-[#0A192F] backdrop-blur-sm bg-white/30 dark:bg-[#0A192F]/30 border border-[#E5E7EB]/30 dark:border-gray-700/30 relative overflow-hidden">
        <h2
          className="font-bebas text-[#0A192F] text-4xl md:text-5xl tracking-tight mb-6 uppercase dark:text-[#FDFDFD]"
        >
          Have a project in mind?
        </h2>
        <Link
          to="/contact"
          className="inline-block bg-[#0284C7] text-[#FDFDFD] font-inter text-sm md:text-base font-medium px-8 py-3.5 rounded-sm hover:bg-[#0284C7]/90 transition-colors duration-300"
        >
          Contact Me
        </Link>
      </section>
    </main>
  );
}
