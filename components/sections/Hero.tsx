
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiGithub, SiLinkedin } from "@icons-pack/react-simple-icons";
import { personalInfo } from "@/data/personal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-6 pt-24"
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* Availability */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />

          <span className="font-mono text-xs text-[var(--muted)]">
            {personalInfo.availability}
          </span>
        </div>

        {/* Introduction */}
        <p className="mb-4 font-mono text-sm text-[var(--accent)]">
          Hello, I'm
        </p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
          {personalInfo.name}
          <span className="text-[var(--accent)]">.</span>
        </h1>

        {/* Role */}
        <h2 className="mt-6 text-xl font-medium text-[var(--muted)] sm:text-2xl">
          {personalInfo.role}
          <span className="mx-3 text-[var(--border)]">/</span>
          {personalInfo.title}
        </h2>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          {personalInfo.description}
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="#projects"
            className="flex items-center gap-2 rounded-md bg-[var(--accent)] px-6 py-3 font-medium text-black transition-transform hover:-translate-y-1"
          >
            View Projects
            <ArrowUpRight size={18} />
          </Link>

          <Link
            href="#contact"
            className="rounded-md border border-[var(--border)] px-6 py-3 text-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Contact Me
          </Link>
        </div>

        {/* Social Links */}
        <div className="mt-12 flex items-center gap-6">
          <Link
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <SiGithub size={21} />
          </Link>

          <Link
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <SiLinkedin size={21} />
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex items-center gap-3 font-mono text-xs text-[var(--muted)]">
          <ArrowDown size={15} />
          Scroll to explore
        </div>

      </div>
    </section>
  );
}
