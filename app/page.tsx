
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />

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
