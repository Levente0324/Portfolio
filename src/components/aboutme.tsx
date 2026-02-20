"use client";

import React from "react";
import { motion } from "framer-motion";

const About = () => (
  <motion.div
    id="aboutme-section"
    className="w-full h-fit border-t border-white/[0.05]"
    style={{ background: "transparent" }}
    initial={{ y: 40, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    {/* SOCIALS */}
    <div className="w-full h-16 flex justify-center items-center">
      <div className="h-12 px-2 py-2 border rounded-full border-white/10 mt-3 flex flex-row justify-between items-center gap-3 glass-panel">
        {[
          {
            href: "https://x.com/LeventeDukay",
            src: "/x.png",
            size: "w-9 h-9",
          },
          {
            href: "https://github.com/Levente0324",
            src: "/github-black.png",
            size: "w-8 h-8",
          },
          {
            href: "https://www.linkedin.com/in/levente-dukay-732050333/",
            src: "/linkdin.png",
            size: "w-6 h-6",
          },
          {
            href: "https://www.instagram.com/leventedukay/",
            src: "/insta.png",
            size: "w-8 h-8",
          },
        ].map(({ href, src, size }) => (
          <div
            key={href}
            className="w-10 h-10 bg-[#FFFFE3] rounded-full flex justify-center items-center hover:scale-125 transition-all duration-200"
          >
            <a href={href} target="_blank" rel="noreferrer">
              <img src={src} className={size} />
            </a>
          </div>
        ))}
      </div>
    </div>

    <div className="w-full h-fit px-6 md:px-16 lg:px-24 mt-10 pb-16">
      <h1 className="text-violet-400 text-4xl md:text-6xl font-semibold mb-8">
        //ABOUT ME
      </h1>

      {/* Glass panel wrapping the about text */}
      <div className="glass-panel glass-panel-hover rounded-2xl p-8 md:p-10 w-full md:w-[85%] lg:w-[72%] corner-borders">
        <p className="text-[#FFFFE3]/85 text-lg md:text-2xl leading-relaxed">
          I'm a{" "}
          <span className="text-[#FF8709] font-semibold">
            20-year-old university student
          </span>{" "}
          based in Hungary. I have been studying web development and design for
          5+ years, alongside a growing interest in software engineering. I'm
          actively looking for opportunities to grow and apply my skills in
          real-world projects. While I don't have industry experience yet, I
          bring{" "}
          <span className="text-yellow-400 font-semibold">
            strong motivation
          </span>
          , a
          <span className="text-cyan-300 font-semibold">
            {" "}
            passion for learning
          </span>
          , and the ability to{" "}
          <span className="text-violet-400 font-semibold">
            quickly adapt
          </span>{" "}
          to new tools and challenges.
        </p>
      </div>
    </div>
  </motion.div>
);

export default About;
