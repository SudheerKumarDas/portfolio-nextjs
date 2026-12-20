
"use client";

import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { personalInfo } from "@/data/personal";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClasses =
    "w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)] disabled:opacity-50";

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-5xl">
            Let's Work Together
            <span className="text-[var(--accent)]">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Have an interesting project, opportunity, or just want to
            talk about technology? Feel free to reach out.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                Contact Information
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                I'm open to discussing full-stack development opportunities,
                collaborations, and interesting engineering ideas.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <Mail className="text-[var(--accent)]" />
                <div>
                  <p className="text-sm text-[var(--muted)]">Email</p>
                  <p className="text-[var(--foreground)]">
                    {personalInfo.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-[var(--accent)]" />
                <div>
                  <p className="text-sm text-[var(--muted)]">Location</p>
                  <p className="text-[var(--foreground)]">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                <SiGithub size={22} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-[var(--foreground)]">
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  disabled={loading}
                  className={inputClasses}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-[var(--foreground)]">
                  Your Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  disabled={loading}
                  className={inputClasses}
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm text-[var(--foreground)]">
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  disabled={loading}
                  className={inputClasses}
                  placeholder="Project inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-[var(--foreground)]">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={5000}
                  disabled={loading}
                  className={`${inputClasses} resize-none`}
                  placeholder="Tell me about your project..."
                />
              </div>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={
                    status.type === "success"
                      ? "text-sm text-green-600"
                      : "text-sm text-red-500"
                  }
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-[#09090b] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
