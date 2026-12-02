import { Braces, Database, PanelsTopLeft, Wrench } from "lucide-react";

const groups = [
  { title: "Frontend", icon: PanelsTopLeft, skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "TypeScript"] },
  { title: "UI & Styling", icon: Braces, skills: ["Tailwind CSS", "Bootstrap", "Responsive Design", "Framer Motion", "Component Systems"] },
  { title: "Backend & Data", icon: Database, skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Firebase Auth"] },
  { title: "Tools & Workflow", icon: Wrench, skills: ["Git & GitHub", "Vercel", "Netlify", "VS Code", "Cursor", "GitHub Copilot"] },
];

export default function TechnicalSkill() {
  return <section id="skills" className="border-t border-white/[.06] bg-[#080b10] py-24 sm:py-28"><div className="section-shell"><div className="reveal-on-scroll mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow mb-4">My toolkit</p><h2 className="text-4xl font-semibold tracking-[-.04em] sm:text-5xl">Skills & technologies</h2></div><p className="max-w-sm text-sm leading-7 text-white/45">The tools I use to design, build, and ship thoughtful digital products.</p></div>
    <div className="grid gap-4 sm:grid-cols-2">{groups.map(({title, icon: Icon, skills}, i) => <article key={title} className="panel reveal-on-scroll rounded-2xl p-6 sm:p-7" data-delay={String(i % 3 + 1)}><div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#c6f36a]/10 text-[#c6f36a]"><Icon size={20}/></span><h3 className="text-lg font-semibold">{title}</h3></div><span className="font-mono text-xs text-white/25">0{i + 1}</span></div><div className="mt-6 flex flex-wrap gap-2">{skills.map(skill => <span key={skill} className="skill-chip rounded-full border border-white/10 bg-white/[.025] px-3 py-2 text-sm text-white/65 hover:border-[#c6f36a]/40 hover:text-[#c6f36a]">{skill}</span>)}</div></article>)}</div>
  </div></section>;
}
