import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { projectsData } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects projects={projectsData} />
      <Contact />
    </>
  );
}
