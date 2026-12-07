import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import useScrollAnimation from "../components/useScrollAnimation";
import proj1 from "../assets/projetsave1/PHOTOPROJET11.png";
import proj2 from "../assets/projetsave2/PHOTOPROJET21.png";
import { ArrowUpRight, Code, Database, Layout, BarChart, PieChart, Palette } from "lucide-react";
import { FaYoutube, FaTiktok, FaInstagram } from "react-icons/fa";

const skills = [
  { num: "01", title: "Python", icon: Code, desc: "Backend development and automation scripts." },
  { num: "02", title: "SQL", icon: Database, desc: "Database design and complex queries." },
  { num: "03", title: "Frontend", icon: Layout, desc: "Responsive interfaces with React and Tailwind." },
  { num: "04", title: "Data Science", icon: BarChart, desc: "Statistical analysis and ML fundamentals." },
  { num: "05", title: "Data Analysis", icon: PieChart, desc: "Visualizing insights from raw data." },
  { num: "06", title: "UI/UX Design", icon: Palette, desc: "Clean editorial interfaces focused on typography." },
];

const socials = [
  { name: "YouTube", link: "https://www.youtube.com/channel/UC8GHD2NXyBYgiSMrcJ9WFWg", Icon: FaYoutube },
  { name: "TikTok", link: "https://tiktok.com", Icon: FaTiktok },
  { name: "Instagram", link: "https://www.instagram.com/cayberyagami/", Icon: FaInstagram },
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

      {/* Skills Section */}
      <section id="skills-preview" className="py-20 px-6 md:py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <h2
            className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-16 uppercase"
          >
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.num}
                className="group relative rounded-xl border border-[#E5E7EB] bg-white/40 dark:bg-[#0A192F]/20 p-6 hover:border-[#0284C7] hover:bg-white/60 dark:hover:bg-[#0A192F]/60 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0284C7]/20"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FDFDFD] dark:bg-[#0284C7] flex items-center justify-center mb-4 group-hover:bg-[#0284C7] transition-colors duration-300">
                  <skill.icon size={18} className="text-[#0A192F] dark:text-[#FDFDFD] group-hover:text-[#FDFDFD]" />
                </div>
                <h3
                  className="font-inter text-[#0A192F] text-lg font-semibold tracking-tight dark:text-[#FDFDFD] mb-2 group-hover:text-[#0284C7] transition-colors duration-300"
                >
                  {skill.title}
                </h3>
                <p className="font-inter text-[#0A192F]/60 text-sm leading-relaxed dark:text-[#FDFDFD]/60">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social-media" className="py-20 px-6 md:py-32 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="font-bebas text-[#0A192F] text-3xl md:text-4xl tracking-tight mb-4 dark:text-[#FDFDFD]"
          >
            WE CREATE CONTENT ABOUT TECH &amp; AI.
          </h2>
          <p className="font-inter text-[#0A192F]/60 text-sm md:text-base mb-12 dark:text-[#FDFDFD]/50">
            I share actionable insights on Data Science, AI, and Web Development. Join me to learn what I discover along the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-[#0284C7]/30 text-[#0284C7] font-inter text-sm md:text-base font-medium px-6 py-3 rounded-sm hover:border-[#0284C7] hover:bg-[#0284C7]/10 hover:text-[#0284C7] hover:shadow-[0_0_15px_rgba(2,132,199,0.4)] transition-all duration-300 min-w-[200px] dark:text-[#0284C7] dark:hover:border-[#0284C7] dark:hover:text-[#0284C7] dark:hover:shadow-[0_0_15px_rgba(2,132,199,0.3)] social-btn"
              >
                <social.Icon size={16} className="text-current" />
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
            <div>
              <h2
                className="font-bebas text-[#0284C7] text-4xl md:text-5xl tracking-tight mb-2 uppercase"
              >
                Featured Works
              </h2>
              <p className="font-inter text-[#0A192F]/60 text-sm md:text-base dark:text-[#FDFDFD]/50">
                A selection of my recent projects. Explore the live builds or view the full gallery to see all the details.
              </p>
            </div>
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
          className="font-bebas text-[#0A192F] text-4xl md:text-5xl tracking-tight mb-4 uppercase dark:text-[#FDFDFD]"
        >
          Have a project in mind?
        </h2>
        <p className="font-inter text-[#0A192F]/70 text-sm md:text-base mb-12 dark:text-[#FDFDFD]/60">
          Whether you need a personal portfolio, a high-converting landing page, or a custom web application, I'm ready to help. Let's bring your ideas to life.
        </p>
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
