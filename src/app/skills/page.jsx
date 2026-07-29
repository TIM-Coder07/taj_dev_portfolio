"use client";

import { motion } from "framer-motion";

/* ---------------- ICON MAP (SVG CDN) ---------------- */
const icon = {
  HTML5:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "JavaScript (ES6+)":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "React.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Express.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  GitHub:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  Tailwind:
    "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  Firebase:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
};

/* ---------------- DATA ---------------- */
const skillCategories = [
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js"],
  },
  {
    title: "UI / Styling",
    skills: ["Tailwind", "Bootstrap", "Framer Motion", "Responsive Design"],
  },
  {
    title: "Backend / MERN",
    skills: ["Node.js", "Express.js", "MongoDB", "Firebase"],
  },
  {
    title: "Tools / Deployment",
    skills: ["Git", "GitHub", "Vercel", "Netlify", "VS Code"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

/* ---------------- COMPONENT ---------------- */
export default function TechnicalSkill() {
  return (
    <section
      id="skills"
      className="relative py-20 bg-[#030712] text-white overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 opacity-20 blur-[130px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-500 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>

          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Modern tools I use to build scalable, fast, and production-ready web
            apps.
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={card}
              whileHover={{ scale: 1.03 }}
              className="relative p-6 rounded-2xl bg-slate-900/60 border border-slate-700/50 backdrop-blur-xl
              hover:border-cyan-400/30 hover:shadow-cyan-500/10 transition-all"
            >
              {/* Title */}
              <h3 className="text-cyan-300 text-xl font-semibold mb-5">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg
                    bg-slate-800/60 border border-slate-700
                    hover:border-cyan-400/40 hover:bg-cyan-500/10 transition"
                  >
                    {/* ICON */}
                    {icon[skill] ? (
                      <img src={icon[skill]} alt={skill} className="w-5 h-5" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    )}

                    {/* TEXT */}
                    <span className="text-slate-300 text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
