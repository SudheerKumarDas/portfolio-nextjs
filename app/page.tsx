
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <About/>
      <Skills />

      <section
        id="home"
        className="flex min-h-screen items-center justify-center"
      >
        <div className="text-center">
          <p className="mb-4 font-mono text-sm text-[var(--accent)]">
            {"<hello world />"}
          </p>

          <h1 className="text-5xl font-bold">
            Sudheer Das
          </h1>

          <p className="mt-4 text-[var(--muted)]">
            Full Stack Developer & Computer Engineer
          </p>
        </div>
      </section>
    </main>
  );
}
