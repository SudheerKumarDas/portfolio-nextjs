
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090b] px-6 text-center">
      <h1 className="text-8xl font-bold text-lime-400">404</h1>

      <h2 className="mt-6 text-2xl font-semibold text-white">
        Page not found
      </h2>

      <p className="mt-3 max-w-md text-zinc-400">
        Sorry, the page you're looking for doesn't exist
        or may have been moved.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300"
      >
        <ArrowLeft size={18} />
        Back to Home
      </Link>
    </main>
  );
}
