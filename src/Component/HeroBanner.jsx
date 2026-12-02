"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import heroImg from "@/assets/sajon1.png";

export default function HeroBanner() {
  return <section className="relative isolate overflow-hidden bg-[#080b10] pb-20 pt-32 sm:pb-28 sm:pt-40" id="home">
    <div className="site-grid pointer-events-none absolute inset-x-0 top-0 h-[760px] -z-10" /><div className="ambient-orb pointer-events-none absolute -right-28 top-28 -z-10 h-96 w-96 rounded-full bg-[#c6f36a]/10 blur-[110px]" />
    <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
      <div className="animate-[fadeUp_.7s_ease-out_both]">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs text-white/70"><span className="status-pulse h-2 w-2 rounded-full bg-[#c6f36a] shadow-[0_0_12px_#c6f36a]" /> Open to work</div>
        <p className="eyebrow mb-5">Hi, I’m Taj Ibne Masud</p>
        <h1 className="max-w-3xl text-5xl font-semibold leading-[1.03] tracking-[-.055em] sm:text-6xl lg:text-[76px]">I build web apps<br />that are fast and<br /><span className="text-[#c6f36a]">easy to use.</span></h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-white/55 sm:text-lg">Full-stack developer from Dhaka. I work with React, Next.js, Node.js and MongoDB, from the first screen to the database.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="#projects" className="accent-link inline-flex items-center justify-center gap-2 rounded-full bg-[#c6f36a] px-6 py-3.5 font-semibold text-[#10150b]">See my projects <ArrowUpRight size={17} /></Link><a href="/Taj_Ibne_Masud_FullStack_Resume.pdf" target="_blank" rel="noreferrer" className="accent-link inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-medium text-white hover:border-white/35">View resume <MoveUpRight size={16} /></a></div>
        <div className="mt-10 flex items-center gap-4 text-sm text-white/45"><span>Find me online</span><span className="h-px w-8 bg-white/15" /><a aria-label="GitHub" href="https://github.com/TIM-Coder07" target="_blank" rel="noreferrer" className="transition hover:text-[#c6f36a]"><FaGithub size={19} /></a><a aria-label="LinkedIn" href="https://www.linkedin.com/in/taj-ibne-masud/" target="_blank" rel="noreferrer" className="transition hover:text-[#c6f36a]"><FaLinkedin size={19} /></a><a href="mailto:sajonwdd72566@gmail.com" className="transition hover:text-[#c6f36a]">Email <ArrowUpRight className="inline" size={13} /></a></div>
      </div>
      <div className="relative mx-auto w-full max-w-[420px] lg:ml-auto">
        <div className="absolute inset-5 rounded-[2rem] border border-[#c6f36a]/25 rotate-6" /><div className="portrait-float relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#141b24] p-3 shadow-2xl"><div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#283344] to-[#111720]"><Image src={heroImg} alt="Portrait of Taj Ibne Masud" fill priority sizes="(max-width: 1024px) 80vw, 420px" className="object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-t from-[#080b10]/70 via-transparent to-transparent" /><div className="absolute bottom-5 left-5 right-5 flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.2em] text-[#c6f36a]">Full-Stack Developer</p><p className="mt-1 text-xl font-semibold">Based in Dhaka.</p></div><span className="grid h-11 w-11 place-items-center rounded-full bg-[#c6f36a] text-black"><ArrowDownRight size={21} /></span></div></div></div>
        <div className="panel soft-bob absolute -bottom-5 -left-6 hidden rounded-2xl px-5 py-4 sm:block"><p className="text-xs text-white/45">MY FOCUS</p><p className="mt-1 text-sm font-semibold">Clean UI · Reliable code</p></div>
      </div>
    </div>
    <style jsx>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }`}</style>
  </section>;
}