
import { personalInfo } from "@/data/personal";

const highlights = [
  {
    label: "Education",
    value: personalInfo.education,
  },
  {
    label: "University",
    value: personalInfo.university,
  },
  {
    label: "College",
    value: personalInfo.college,
  },
  {
    label: "Location",
    value: personalInfo.location,
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="font-mono text-sm text-[var(--accent)]">
            01 / ABOUT ME
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
            A little about me.
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2">

          {/* Introduction */}
          <div>
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              Who am I?
            </h3>

            <p className="mt-6 leading-8 text-[var(--muted)]">
              I'm a Computer Engineering graduate from Nepal Engineering
              College, affiliated with Pokhara University.
              I enjoy building web applications and exploring
              how technology can solve real-world problems.
            </p>

            <p className="mt-5 leading-8 text-[var(--muted)]">
              My interests include full-stack development,
              backend engineering, Linux, open-source software,
              and system design. I'm continuously learning
              and working on projects to improve my skills.
            </p>
          </div>

          {/* Personal Information */}
          <div>
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              Background
            </h3>

            <div className="mt-6 space-y-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 border-b border-[var(--border)] pb-4 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-[var(--muted)]">
                    {item.label}
                  </span>

                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="mt-16">
          <h3 className="mb-6 text-xl font-semibold text-[var(--foreground)]">
            Things I'm interested in
          </h3>

          <div className="flex flex-wrap gap-3">
            {personalInfo.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-2 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
