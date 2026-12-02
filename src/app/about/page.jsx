import { ArrowUpRight, Code2, Gauge, Layers3 } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Clean code", text: "Reusable components and code that is easy to read and change later." },
  { icon: Gauge, title: "Fast by default", text: "Responsive pages that load quickly on phones and desktops." },
  { icon: Layers3, title: "Full stack", text: "UI, APIs, authentication and database, built to work together." },
];

export default function About() {
  return <section id="about" className="relative border-t border-white/[.06] bg-[#0b0f15] py-24 sm:py-28"><div className="section-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
    <div className="reveal-on-scroll"><p className="eyebrow mb-5">A little about me</p><h2 className="text-4xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">From ceramics<br/><span className="text-white/35">to code.</span></h2><a href="mailto:sajonwdd72566@gmail.com" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#c6f36a] hover:text-white">Let’s connect <ArrowUpRight size={16}/></a></div>
    <div className="reveal-on-scroll" data-delay="1"><p className="text-lg leading-8 text-white/70">I’m <strong className="font-semibold text-white">Taj Ibne Masud</strong>, a full-stack developer from Dhaka. I studied Ceramics Technology, then got hooked on web development and never looked back. Today I build with React, Next.js, Node.js, Express and MongoDB.</p><p className="mt-5 leading-8 text-white/50">I like building things that simply work: pages that load fast, forms that don’t break, and logins that keep data safe. So far I’ve shipped six live projects, including an e-commerce store and a banking system with role-based access. I use AI tools like Cursor and Copilot to move faster, but I review and test the code myself.</p>
      <div className="mt-9 grid gap-3 sm:grid-cols-3">{highlights.map(({icon: Icon, title, text}) => <article key={title} className="panel reveal-on-scroll rounded-2xl p-5"><Icon size={21} className="text-[#c6f36a]"/><h3 className="mt-4 text-sm font-semibold">{title}</h3><p className="mt-2 text-xs leading-6 text-white/45">{text}</p></article>)}</div>
    </div>
  </div></section>;
}