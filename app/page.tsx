
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";

import GitHubStats from "@/components/sections/GitHubStats";
import Repositories from "@/components/sections/Repositories";
import ContributionCalendar from "@/components/sections/ContributionCalendar";

import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <GitHubStats />
      <Repositories />
      <ContributionCalendar />
      <Contact />
      <Footer />
    </main>
  );
}
