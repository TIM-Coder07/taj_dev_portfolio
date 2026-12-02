import HeroBanner from "@/Component/HeroBanner";
import About from "./about/page";
import ProjectsPage from "./projects/page";
import ContactPage from "./contact/page";
import TechnicalSkill from "./skills/page";

export default function Home() {
  return <main><HeroBanner /><About /><TechnicalSkill /><ProjectsPage /><ContactPage /></main>;
}
