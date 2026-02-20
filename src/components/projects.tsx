"use client";

import React from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/lib/button";

const projects = [
  {
    href: "https://github.com/Levente0324/Vizsgaremek-project.git",
    title: "Final Year School Project",
    year: "2025",
    type: "UI/UX Design & Development",
    stack: "NextJS, NestJS, Prisma, MySQL",
  },
  {
    href: "https://github.com/Levente0324/BurnBot-AI.git",
    title: "BurnBot AI",
    year: "2026",
    type: "UI/UX Design & Development",
    stack: "Vite, NodeJS, Supabase, Stripe",
  },
  {
    href: "https://github.com/Levente0324/TanarHub.git",
    title: "TanarHub",
    year: "2026",
    type: "UI/UX Design & Development",
    stack: "NextJS, Supabase, Stripe",
  },
  {
    href: "https://github.com/Levente0324/README-Library.git",
    title: "README Library",
    year: "2026",
    type: "UI/UX Design & Development",
    stack: "NextJS, Tailwind",
  },
];

const Projects = () => (
  <motion.div
    id="projects-section"
    className="w-full h-fit px-6 md:px-16 lg:px-24 mt-6 pb-16"
    style={{ background: "transparent" }}
    initial={{ y: 80, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    <h1 className="text-4xl md:text-6xl text-violet-400 font-semibold mb-6">
      //MY PROJECTS
    </h1>

    {/* Glass container for the list */}
    <div className="glass-panel rounded-2xl overflow-hidden">
      {projects.map((project, i) => (
        <motion.a
          key={project.title}
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="group block w-full glass-panel-hover"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.07, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div
            className="w-full flex flex-row justify-between items-center py-6 px-8 transition-all duration-300"
            style={{
              borderBottom:
                i < projects.length - 1
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "none",
            }}
          >
            {/* Left — title + year */}
            <div className="flex flex-col gap-1">
              <h2 className="text-[#FFFFE3] text-xl md:text-2xl font-semibold group-hover:text-violet-400 group-hover:translate-x-2 transition-all duration-300 ease-out">
                {project.title}
              </h2>
              <span className="text-[#FFFFE3]/35 text-sm group-hover:translate-x-2 transition-all duration-200 ease-out">
                {project.year}
              </span>
            </div>

            {/* Right — type + stack */}
            <div className="hidden sm:flex flex-col items-end gap-1">
              <span className="text-[#FFFFE3]/65 text-sm md:text-base group-hover:-translate-x-2 transition-all duration-300 ease-out">
                {project.type}
              </span>
              <span className="text-[#FFFFE3]/30 text-xs md:text-sm group-hover:-translate-x-2 transition-all duration-200 ease-out">
                {project.stack}
              </span>
            </div>
          </div>
        </motion.a>
      ))}
    </div>

    {/* SEE MORE */}
    <div className="w-full h-24 mt-6 flex justify-center items-center">
      <a
        href="https://github.com/Levente0324?tab=repositories"
        target="_blank"
        rel="noreferrer"
      >
        <MagneticButton scale={1.05} tollerance={0.3} borderRadius={9999}>
          <div className="flex justify-center items-center w-56 h-20">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="w-48 h-[64px] rounded-full text-[#FFFFE3]/75 text-lg font-semibold tracking-wide hover:text-violet-400 transition-colors duration-300 glass-panel glass-panel-hover"
            >
              See more
            </motion.button>
          </div>
        </MagneticButton>
      </a>
    </div>
  </motion.div>
);

export default Projects;
