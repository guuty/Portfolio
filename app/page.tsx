import About from "@/app/components/About";
import Education from "@/app/components/Education";
import Experience from "@/app/components/Experience";
import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import Skills from "@/app/components/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
    </main>
  );
}