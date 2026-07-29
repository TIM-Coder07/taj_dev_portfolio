import HeroBanner from "@/Component/HeroBanner";
import About from "./about/page";
import ProjectsPage from "./projects/page";
import ContactPage from "./contact/page";
import TechnicalSkill from "./skills/page";

export default function Home() {
  return (
    <div className="pt-20">
      <section id="home" className="scroll-mt-24">
        <HeroBanner />
      </section>

      <section id="about" className="scroll-mt-24">
        <About />
      </section>

      <section id="skills" className="scroll-mt-24">
        <TechnicalSkill />
      </section>

      <section id="projects" className="scroll-mt-24">
        <ProjectsPage />
      </section>

      <section id="contact" className="scroll-mt-24">
        <ContactPage />
      </section>
    </div>
  );
}
