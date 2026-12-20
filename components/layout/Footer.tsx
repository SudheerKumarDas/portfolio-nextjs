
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
    <footer className="border-t border-[var(--border)] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight text-[var(--foreground)]"
            >
              Sudheer<span className="text-[var(--accent)]">.</span>
            </a>

            <p className="mt-2 text-sm text-[var(--muted)]">
              Full Stack Developer · Computer Engineer
            </p>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Kathmandu, Nepal
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row">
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
