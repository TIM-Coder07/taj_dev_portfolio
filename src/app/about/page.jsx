"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="relative bg-[#0f172a] text-white px-4 sm:px-6 lg:px-10 py-12 sm:py-16 overflow-hidden">
      {/* Glow Background (Hero Consistent) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-20 blur-[140px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-xl"
      >
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          About Me
        </h1>

        {/* Paragraph 1 */}
        <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-5">
          I am <span className=" font-semibold">Taj Ibne Masud</span>, a
          passionate
          <span className="text-purple-400 font-semibold">
            Frontend Developer (MERN Stack)
          </span>
          focused on building modern, responsive, and user-friendly web
          applications. I specialize in
          <span className="">React.js, Next.js, and Express.js</span>, with a
          strong interest in crafting clean UI/UX and scalable frontend
          architectures.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-5">
          I enjoy transforming ideas into real-world digital products such as
          e-commerce platforms, dashboards, landing pages, and portfolio
          websites. My development approach emphasizes performance,
          accessibility, and reusable component-based design.
        </p>

        {/* Paragraph 3 */}
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-5">
          Alongside core development, I actively use AI-assisted tools like
          ChatGPT, GitHub Copilot, and Cursor to enhance productivity, improve
          debugging, and streamline workflows while ensuring full understanding
          of the code I write.
        </p>

        {/* Paragraph 4 */}
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
          My goal is to grow as a{" "}
          <span className=" font-semibold">professional software engineer</span>{" "}
          and contribute to impactful products that solve real-world problems
          while continuously improving my skills in modern web technologies and
          system design.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
