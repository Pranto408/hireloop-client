import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

const footerLinks = {
  Product: [
    { label: "Job Discovery", href: "/jobs" },
    { label: "Worker AI", href: "/worker-ai" },
    { label: "Companies", href: "/companies" },
    { label: "Salary Data", href: "/salary" },
  ],
  Navigations: [
    { label: "Help Center", href: "/help" },
    { label: "Career Library", href: "/career-library" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Brand Guideline", href: "/brand" },
    { label: "Newsroom", href: "/newsroom" },
  ],
};

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: <FaFacebookF size={18} />,
    bg: "bg-[#2A2A2A]",
  },
  {
    label: "GitHub",
    href: "https://github.com/Pranto408",
    icon: <FaGithub size={18} />,
    bg: "bg-[#6C63FF]",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/prantodutta",
    icon: <FaLinkedinIn size={18} />,
    bg: "bg-[#2A2A2A]",
  },
];

export default function HireLoopFooter() {
  return (
    <footer className="bg-[#0E0E0E] border-t border-white/5 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-1 w-fit">
              <span className="text-2xl font-extrabold tracking-tight text-[#3B9EFF]">
                hireloop
              </span>
            </Link>

            <p className="text-sm text-gray-500 max-w-[260px]">
              The AI-native career platform built for modern professionals.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-[#7C6FF7] uppercase">
                {category}
              </h3>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Social */}
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${social.bg} w-10 h-10 flex items-center justify-center rounded-lg text-white hover:opacity-80 transition`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-xs text-gray-600 text-center sm:text-right">
            © 2026 HireLoop. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
