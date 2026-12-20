
import { personalInfo } from "@/data/personal";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight"
            >
              Sudheer<span className="text-lime-400">.</span>
            </a>

            <p className="mt-2 text-sm text-zinc-500">
              Full Stack Developer · Computer Engineer
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Kathmandu, Nepal
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-zinc-400 transition hover:text-lime-400"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-zinc-800 pt-6 text-sm text-zinc-500 sm:flex-row">
          <p>
           © 2026 {personalInfo.name}. All rights reserved.
          </p>

          <p>
            Designed & built with Next.js and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
