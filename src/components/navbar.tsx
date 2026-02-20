"use client";

import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-24">
      <motion.header
        className="flex items-center justify-between px-5 h-[58px] w-full max-w-full rounded-2xl"
        style={{
          background: "rgba(18,20,18,0.72)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.09)",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.06) inset",
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* GITHUB — left */}
        <a
          href="https://github.com/Levente0324"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 rounded-xl px-2.5 py-1.5 transition-all duration-200 hover:bg-white/[0.06]"
        >
          <img
            src="/github.png"
            className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity"
          />
          <span className="text-[#FFFFE3]/70 text-sm font-medium group-hover:text-violet-400 transition-colors duration-200 hidden sm:block">
            Levente0324
          </span>
        </a>

        {/* NAV LINKS — center */}
        <nav className="flex items-center gap-0.5">
          {[
            {
              label: "Home",
              icon: "/home.png",
              iconHover: "/home-after.png",
              action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
            },
            {
              label: "My Projects",
              icon: "/projects.png",
              iconHover: "/projects-after.png",
              action: () =>
                document
                  .getElementById("projects-section")
                  ?.scrollIntoView({ behavior: "smooth" }),
            },
            {
              label: "About me",
              icon: "/user.png",
              iconHover: "/user-after.png",
              action: () =>
                document
                  .getElementById("aboutme-section")
                  ?.scrollIntoView({ behavior: "smooth" }),
            },
          ].map(({ label, icon, iconHover, action }) => (
            <button
              key={label}
              onClick={action}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[#FFFFE3]/60 text-sm font-medium hover:text-[#FFFFE3] hover:bg-white/[0.05] transition-all duration-200"
            >
              <div className="relative w-4 h-4 flex-shrink-0">
                <img
                  src={icon}
                  className="absolute w-4 h-4 transition-opacity duration-150 group-hover:opacity-0"
                />
                <img
                  src={iconHover}
                  className="absolute w-4 h-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                />
              </div>
              <span className="hidden md:block">{label}</span>
            </button>
          ))}
        </nav>

        {/* CONTACT — right */}
        <button
          onClick={() =>
            document
              .getElementById("footer-section")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-violet-500/10"
          style={{
            border: "1px solid rgba(167,139,250,0.22)",
            color: "rgba(255,255,227,0.75)",
          }}
        >
          <div className="relative w-4 h-4 flex-shrink-0">
            <img
              src="/email.png"
              className="absolute w-4 h-4 transition-opacity duration-150 group-hover:opacity-0"
            />
            <img
              src="/email-after.png"
              className="absolute w-4 h-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            />
          </div>
          <span className="hidden sm:block group-hover:text-violet-400 transition-colors duration-200">
            Contact me
          </span>
        </button>
      </motion.header>
    </div>
  );
};

export default Navbar;
