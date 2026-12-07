import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import useScrollAnimation from "../components/useScrollAnimation";
import profilePic from "../assets/PHOTO PROFILE.jpg";
import { FaYoutube, FaTiktok, FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const links = [
  { name: "Main Portfolio", href: "/", internal: true },
  { name: "YouTube", href: "https://www.youtube.com/channel/UC8GHD2NXyBYgiSMrcJ9WFWg", external: true, Icon: FaYoutube },
  { name: "TikTok", href: "https://tiktok.com", external: true, Icon: FaTiktok },
  { name: "Instagram", href: "https://www.instagram.com/cayberyagami/", external: true, Icon: FaInstagram },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/cayber-yagami-131824454/", external: true, Icon: FaLinkedin },
  { name: "GitHub", href: "https://github.com/cyberyagami", external: true, Icon: FaGithub },
  { name: "Email", href: "mailto:cayberyagami@gmail.com", external: false, Icon: FaEnvelope },
];

export default function Links() {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref}
      className="scroll-reveal bg-transparent min-h-screen py-20 px-6 md:py-32 md:px-12 relative overflow-hidden"
    >
      <BackButton className="mb-8" />

      {/* Profile Header */}
      <div className="max-w-md mx-auto text-center mb-16">
        <div className="flex justify-center mb-4">
          <img
            src={profilePic}
            alt="Profile"
            className="w-24 h-24 rounded-full ring-2 ring-[#0284C7] ring-offset-2 object-cover"
          />
        </div>
        <h2 className="font-bebas text-[#0A192F] text-3xl md:text-4xl tracking-tight mb-2 dark:text-[#FDFDFD]">
          CYBER YAGAMI
        </h2>
        <p className="font-inter text-[#0A192F]/70 text-sm dark:text-[#FDFDFD]/60">
          Data Science Student & Web Developer
        </p>
      </div>

      <div className="max-w-md mx-auto">
        <div className="space-y-3">
          {links.map((link) => {
            const isInternal = link.internal;
            return (
              isInternal ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="flex items-center justify-center gap-2 w-full bg-[#FDFDFD] dark:bg-[#0A192F] border border-[#E5E7EB] dark:border-gray-700 text-[#0A192F] dark:text-[#FDFDFD] font-inter text-base font-medium px-6 py-4 rounded-sm hover:bg-[#0284C7] hover:text-[#FDFDFD] transition-colors duration-300 social-btn"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#FDFDFD] dark:bg-[#0A192F] border border-[#E5E7EB] dark:border-gray-700 text-[#0A192F] dark:text-[#FDFDFD] font-inter text-base font-medium px-6 py-4 rounded-sm hover:bg-[#0284C7] hover:text-[#FDFDFD] transition-colors duration-300 social-btn"
                >
                  <link.Icon size={18} className="text-current" />
                  {link.name}
                </a>
              )
            );
          })}
        </div>
      </div>
    </section>
  );
}
