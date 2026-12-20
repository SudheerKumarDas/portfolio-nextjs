
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="font-mono text-sm text-[var(--accent)]">
            02 / TECHNICAL SKILLS
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
            Technologies I work with.
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">
            Here are the tools and technologies I use
            to build applications and solve problems.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid gap-5 sm:grid-cols-2">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
            >
              {/* Category Number */}
              <span className="font-mono text-xs text-[var(--accent)]">
                0{index + 1}
              </span>

              {/* Category Title */}
              <h3 className="mt-4 text-lg font-semibold text-[var(--foreground)]">
                {category.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {category.description}
              </p>

              {/* Skills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[var(--border)] px-3 py-2 font-mono text-xs text-[var(--muted)] transition-colors group-hover:border-[var(--border)] hover:!border-[var(--accent)] hover:!text-[var(--accent)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
