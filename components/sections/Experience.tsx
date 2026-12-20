
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="font-mono text-sm text-[var(--accent)]">
            04 / MY JOURNEY
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Education & Experience.
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">
            My educational background, qualifications,
            and journey as a developer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative ml-2 border-l border-[var(--border)] pl-8">

          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="relative mb-12 last:mb-0"
            >

              {/* Timeline Dot */}
              <div className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-[var(--accent)] bg-[var(--background)]" />

              {/* Content */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 transition-colors hover:border-[var(--accent)]">

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {experience.type}
                  </span>

                  <span className="font-mono text-xs text-[var(--muted)]">
                    {experience.period}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {experience.title}
                </h3>

                <p className="mt-1 text-sm text-[var(--muted)]">
                  {experience.organization}
                </p>

                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  {experience.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-md border border-[var(--border)] px-3 py-1.5 font-mono text-xs text-[var(--muted)]"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
