"use client";

import React from "react";
import { motion } from "framer-motion";

// ── TRUE CSS 3D CUBE (preserve-3d, 6 faces) ──
const GlassCube = ({
  size = 70,
  color = "rgba(167,139,250,0.12)",
  borderColor = "rgba(167,139,250,0.3)",
  rotateX = 20,
  rotateY = 30,
}: {
  size?: number;
  color?: string;
  borderColor?: string;
  rotateX?: number;
  rotateY?: number;
}) => {
  const s = size / 2;
  const face: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    background: color,
    border: `1px solid ${borderColor}`,
    backdropFilter: "blur(6px)",
    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2)`,
  };
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        transformStyle: "preserve-3d",
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
    >
      <div style={{ ...face, transform: `translateZ(${s}px)` }} />
      <div
        style={{ ...face, transform: `rotateY(180deg) translateZ(${s}px)` }}
      />
      <div
        style={{ ...face, transform: `rotateY(90deg) translateZ(${s}px)` }}
      />
      <div
        style={{ ...face, transform: `rotateY(-90deg) translateZ(${s}px)` }}
      />
      <div
        style={{
          ...face,
          transform: `rotateX(90deg) translateZ(${s}px)`,
          background: `rgba(255,255,255,0.08)`,
        }}
      />
      <div
        style={{ ...face, transform: `rotateX(-90deg) translateZ(${s}px)` }}
      />
    </div>
  );
};

// ── GLOWING SPHERE ──
const GlowSphere = ({
  size = 60,
  color = "#a78bfa",
}: {
  size?: number;
  color?: string;
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.6), ${color}99 40%, ${color}33 70%, transparent)`,
      boxShadow: `0 0 ${size * 0.7}px ${color}66, 0 0 ${size * 0.3}px ${color}44`,
      border: "1px solid rgba(255,255,255,0.18)",
    }}
  />
);

// ── CODE BRACKET "< />" (3D Bubble Style) ──
const CodeBracket = ({
  size = 100,
  color = "cyan",
}: {
  size?: number;
  color?: "cyan" | "purple";
}) => (
  <div
    className={`font-black italic flex items-center justify-center ${
      color === "cyan" ? "bubble-text-cyan" : "bubble-text-purple"
    }`}
    style={{
      width: size * 1.5,
      height: size,
      fontSize: size * 0.8,
      lineHeight: 1,
      filter: `drop-shadow(0 10px 20px rgba(0,0,0,0.5))`,
    }}
  >
    {"</>"}
  </div>
);

// ── DIAMOND ──
const Diamond = ({
  size = 50,
  color = "#facc15",
}: {
  size?: number;
  color?: string;
}) => (
  <div
    style={{
      width: size,
      height: size,
      transform: "rotate(45deg)",
      background: `linear-gradient(135deg, rgba(255,255,255,0.2) 0%, ${color} 50%, rgba(0,0,0,0.2) 100%)`,
      boxShadow: `0 0 ${size * 0.4}px ${color}66, inset 0 0 10px rgba(255,255,255,0.3)`,
      border: "1px solid rgba(255,255,255,0.1)",
    }}
  />
);

const floatIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.2 },
  animate: { opacity: 1, scale: 1 },
  transition: {
    duration: 1,
    delay,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
});

const Hero = () => (
  <div
    className="relative w-full overflow-hidden"
    style={{
      minHeight: "calc(100vh - 86px)",
      marginTop: "0px",
      perspective: "1200px",
    }}
  >
    {/* ── FLOATING 3D SHAPES (Original Detailed Version) ── */}

    {/* Top-left: violet cube */}
    <motion.div
      className="pointer-events-none absolute top-[20%] left-[12%] hidden md:block"
      {...floatIn(0.3)}
    >
      <motion.div className="float-a" style={{ transformStyle: "preserve-3d" }}>
        <GlassCube
          size={90}
          color="rgba(139,92,246,0.15)"
          borderColor="rgba(167,139,250,0.35)"
          rotateX={20}
          rotateY={0}
        />
      </motion.div>
    </motion.div>

    {/* Top-right: glowing violet sphere */}
    <motion.div
      className="pointer-events-none absolute top-[19%] right-[13%] hidden md:block float-b"
      {...floatIn(0.5)}
    >
      <GlowSphere size={80} color="#a78bfa" />
    </motion.div>

    {/* Left-center: "< />" Code Bracket (Purple) */}
    <motion.div
      className="pointer-events-none absolute top-[43%] left-[2%] -translate-y-1/2 hidden lg:block float-a"
      {...floatIn(0.2)}
    >
      <CodeBracket size={140} color="purple" />
    </motion.div>

    {/* Right-center: "< />" Code Bracket (Cyan) */}
    <motion.div
      className="pointer-events-none absolute top-[40%] right-[3%] -translate-y-1/2 hidden lg:block float-b"
      {...floatIn(0.2)}
    >
      <CodeBracket size={140} color="cyan" />
    </motion.div>

    {/* Bottom-right: yellow diamond */}
    <motion.div
      className="pointer-events-none absolute bottom-[18%] right-[14%] hidden md:block float-a"
      {...floatIn(0.9)}
    >
      <Diamond size={56} color="#facc15" />
    </motion.div>

    {/* Bottom-left: cyan sphere */}
    <motion.div
      className="pointer-events-none absolute bottom-[11%] left-[12%] hidden md:block float-b"
      {...floatIn(1.1)}
    >
      <GlowSphere size={45} color="#22d3ee" />
    </motion.div>

    {/* Small cube bottom-center-right */}
    <motion.div
      className="pointer-events-none absolute bottom-[29%] left-[17%] hidden lg:block"
      {...floatIn(0.8)}
    >
      <motion.div className="float-b" style={{ transformStyle: "preserve-3d" }}>
        <GlassCube
          size={50}
          color="rgba(250,204,21,0.1)"
          borderColor="rgba(250,204,21,0.25)"
          rotateX={25}
          rotateY={0}
        />
      </motion.div>
    </motion.div>

    {/* ── HERO CONTENT ── */}
    <div
      className="relative z-10 flex flex-col items-center justify-center w-full px-4"
      style={{
        minHeight: "calc(100vh - 86px)",
        paddingTop: "2rem",
        paddingBottom: "2rem",
      }}
    >
      {/* BADGE */}
      <motion.div
        className="flex items-center gap-3 mb-8"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <img
          src="/me.jpg"
          className="w-11 h-11 rounded-full"
          style={{
            boxShadow:
              "0 0 0 2px rgba(255,255,255,0.1), 0 0 24px rgba(139,92,246,0.4)",
          }}
        />
        <div className="flex items-center gap-2.5 rounded-full px-4 py-2 glass-panel h-[54px]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
          <span className="text-[#FFFFE3]/90 text-base tracking-wide">
            Hi, I'm{" "}
            <span className="text-[#FF8709] font-semibold">Levente</span>
          </span>
        </div>
      </motion.div>

      {/* FULL-STACK — 3D bubble purple */}
      <motion.div
        className="flex justify-center"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      >
        <h1
          className="bubble-text-purple font-black text-center"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 9rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.88,
          }}
        >
          FULL-STACK
        </h1>
      </motion.div>

      {/* WEB DEVELOPER */}
      <motion.div
        className="flex justify-center items-baseline gap-3 md:gap-5"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.18 }}
      >
        <h1
          className="font-black"
          style={{
            fontSize: "clamp(3rem, 10.5vw, 8rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.88,
            color: "#facc15",
            textShadow: "0 0 60px rgba(250,204,21,0.45)",
          }}
        >
          WEB
        </h1>
        <h1
          className="font-black"
          style={{
            fontSize: "clamp(3rem, 10.5vw, 8rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.88,
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(255,255,227,0.65)",
          }}
        >
          DEVELOPER
        </h1>
      </motion.div>

      {/* & DESIGNER — 3D bubble cyan */}
      <motion.div
        className="flex justify-center items-baseline gap-3 md:gap-5 mb-8"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.26 }}
      >
        <h1
          className="font-black"
          style={{
            fontSize: "clamp(3rem, 10.5vw, 8rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.88,
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(255,255,227,0.4)",
          }}
        >
          &amp;
        </h1>
        <h1
          className="bubble-text-cyan font-black italic"
          style={{
            fontSize: "clamp(3rem, 10.5vw, 8rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.88,
          }}
        >
          DESIGNER.
        </h1>
      </motion.div>

      {/* TAGLINE */}
      <motion.div
        className="flex justify-center mt-3"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.36 }}
      >
        <p className="text-[#FFFFE3]/50 text-base md:text-xl text-center leading-relaxed max-w-2xl">
          I build seamless web applications with a balance of
          <br className="hidden sm:block" />{" "}
          <span className="text-violet-400">clean code</span>,{" "}
          <span className="text-yellow-400">performance</span> and{" "}
          <span className="text-cyan-300">user-focused</span> design.
        </p>
      </motion.div>
    </div>
  </div>
);

export default Hero;
