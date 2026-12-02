"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function AppNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll(); window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = isOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [isOpen]);
  const goTo = (href) => { setIsOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); };
  return <>
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${scrolled ? "border-white/10 bg-[#080b10]/90 shadow-lg backdrop-blur-xl" : "border-transparent bg-[#080b10]/60 backdrop-blur-md"}`}>
      <div className="section-shell flex h-[76px] items-center justify-between">
        <Link href="#home" onClick={() => goTo("#home")} className="flex items-center gap-3" aria-label="Taj home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#c6f36a] text-sm font-black tracking-tight text-[#10150b]">TI.</span>
          <span className="text-sm font-semibold tracking-wide">TAJ IBNE MASUD<span className="ml-2 hidden text-xs font-normal text-white/40 sm:inline">/ DEVELOPER</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">{navLinks.map((item) => <Link key={item.href} href={item.href} className="nav-link text-sm text-white/60 transition hover:text-[#c6f36a]">{item.label}</Link>)}<Link href="#contact" className="accent-link inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-[#c6f36a]">Let’s talk <ArrowUpRight size={15}/></Link></nav>
        <button type="button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white md:hidden">{isOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </header>
    {isOpen && <div className="fixed inset-0 z-40 bg-[#080b10] px-6 pb-10 pt-28 md:hidden"><nav className="flex flex-col gap-2">{navLinks.map((item, i) => <Link key={item.href} href={item.href} onClick={() => goTo(item.href)} className="flex items-center justify-between border-b border-white/10 py-5 text-2xl font-semibold">{item.label}<span className="text-sm text-[#c6f36a]">0{i + 1}</span></Link>)}<Link href="#contact" onClick={() => goTo("#contact")} className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#c6f36a] px-5 py-4 font-semibold text-black">Start a conversation <ArrowUpRight size={18}/></Link></nav></div>}
  </>;
}
