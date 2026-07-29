"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaDribbble, FaFacebook, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { TypeAnimation } from "react-type-animation";
import heroImg from "@/assets/sajon2.png";

const HeroBanner = () => {
  return (
    <section className="relative flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-16 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 opacity-20 blur-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <h3 className="text-xs sm:text-sm uppercase tracking-widest text-gray-400 mb-3 sm:mb-4">
            Hi there, I’m
          </h3>

          <TypeAnimation
            sequence={[
              "Taj Ibne Masud",
              2000,
              "Web Developer",
              2000,
              "UI Engineer",
              2000,
              "MERN Stack Developer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-orange-400"
          />

          {/* ✨ MODERN DESCRIPTION (UPDATED) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed mt-6 sm:mt-8 mb-8 sm:mb-10 max-w-xl mx-auto md:mx-0"
          >
            I’m a
            <span className=" font-medium">
              Frontend-focused MERN Developer
            </span>
            who builds fast, scalable, and visually engaging web applications. I
            specialize in creating modern interfaces  using
            
              React, Next.js, Tailwind CSS
            
            along with backend development using 
            
              Node.js, Express.js, and MongoDB
            
            . I also work with authentication systems like
            <span className=" font-medium">
              JWT, Firebase Auth, and Better Auth
            </span>
            and build real-world features such as REST APIs, CRUD operations, form
            handling, protected routes, and role-based UI. My focus is on performance,
            responsiveness, and delivering smooth user experiences across all devices.
          </motion.p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 mb-8 sm:mb-10">
            <Link
              href="#contact"
              className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition duration-300 w-full sm:w-auto text-center"
            >
              Contact Me
            </Link>

            <a
              href="https://drive.google.com/file/d/1MoqeCRDa2B2Ssfm_i_FqpUi-b1D-PDpD/view?pli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-gray-500 text-white hover:bg-white hover:text-black transition duration-300 w-full sm:w-auto text-center"
            >
              Download CV
            </a>
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-start gap-5 text-xl">
            {[
              {
                icon: <FaFacebook />,
                link: "https://www.facebook.com/profile.php?id=100076012159979",
              },
              { icon: <FaTwitter />, link: "https://x.com/TIMSajon1" },
              { icon: <FaDribbble />, link: "https://dribbble.com/Sajon007" },
              { icon: <SiGithub />, link: "https://github.com/TIM-Coder07" },
              {
                icon: <FaLinkedinIn />,
                link: "https://www.linkedin.com/in/taj-ibne-masud",
              },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.link}
                target="_blank"
                className="text-gray-400 hover:text-white transition hover:-translate-y-1 duration-300"
              >
                {item.icon}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center order-last md:order-0 mt-6 md:mt-0"
        >
          <div className="relative w-[240px] sm:w-[280px] md:w-[350px] lg:w-[400px] transition-transform duration-500 hover:scale-[1.02]">
            <Image
              src={heroImg}
              alt="Hero"
              width={400}
              height={500}
              className="rounded-2xl shadow-2xl object-cover w-full h-auto"
            />

            {/* glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 blur-2xl -z-10 rounded-2xl" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroBanner;