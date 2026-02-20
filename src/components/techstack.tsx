"use client";

import React from "react";
import { motion } from "framer-motion";

const glassStyles =
  "glass-panel glass-panel-hover flex flex-col justify-center items-center rounded-2xl relative overflow-hidden group transition-all duration-300";

const Glow = ({ color }: { color: string }) => (
  <div
    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
    style={{
      background: `radial-gradient(circle at center, ${color}33 0%, transparent 70%)`,
    }}
  />
);

interface TechTileProps {
  src: string;
  label: string;
  glow: string;
  className?: string;
}

const IconImg = ({
  src,
  label,
  glow,
  className = "w-10 h-10",
}: TechTileProps) => (
  <img
    src={src}
    alt={label}
    className={`${className} object-contain transition-transform duration-300 group-hover:scale-110 relative z-10`}
    style={{
      filter: `drop-shadow(0 0 8px ${glow}66) drop-shadow(0 4px 6px rgba(0,0,0,0.5))`,
    }}
  />
);

const SmallTile = ({ src, label, glow }: TechTileProps) => (
  <div className={`${glassStyles} w-24 h-24 sm:w-28 sm:h-28`}>
    <Glow color={glow} />
    <IconImg
      src={src}
      label={label}
      glow={glow}
      className="w-10 h-10 sm:w-12 sm:h-12 mb-2"
    />
    <span className="text-[#FFFFE3]/60 text-xs font-medium group-hover:text-[#FFFFE3] relative z-10 transition-colors">
      {label}
    </span>
  </div>
);

const WideTile = ({ src, label, glow }: TechTileProps) => (
  <div className={`${glassStyles} w-[208px] h-24 sm:w-[240px] sm:h-28`}>
    <Glow color={glow} />
    <div className="flex items-center gap-4 relative z-10">
      <IconImg
        src={src}
        label={label}
        glow={glow}
        className="w-10 h-10 sm:w-12 sm:h-12"
      />
      <span className="text-[#FFFFE3]/60 text-base font-medium group-hover:text-[#FFFFE3] transition-colors">
        {label}
      </span>
    </div>
  </div>
);

const LargeTile = ({ src, label, glow }: TechTileProps) => (
  <div
    className={`${glassStyles} w-[208px] h-[208px] sm:w-[240px] sm:h-[240px]`}
  >
    <Glow color={glow} />
    <IconImg
      src={src}
      label={label}
      glow={glow}
      className="w-20 h-20 sm:w-24 sm:h-24 mb-4"
    />
    <span className="text-[#FFFFE3]/60 text-lg font-medium group-hover:text-[#FFFFE3] relative z-10 transition-colors">
      {label}
    </span>
  </div>
);

const Stack = () => (
  <motion.div
    className="w-full h-fit -mt-10 pb-16"
    style={{ background: "transparent" }}
    initial={{ y: 80, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    <div className="w-full h-fit px-6 md:px-16 lg:px-24 py-8">
      <h1 className="text-violet-400 text-4xl md:text-6xl font-semibold">
        //MY TECH STACK
      </h1>
      <div className="flex justify-center items-center text-center mt-6 w-full">
        <p className="text-[#FFFFE3]/55 text-base md:text-xl leading-relaxed max-w-6xl">
          I work with a broad range of{" "}
          <span className="text-cyan-300 font-semibold">
            modern technologies
          </span>
          , tools, and frameworks to craft reliable, efficient, and scalable
          digital solutions tailored to{" "}
          <span className="text-yellow-400 font-semibold">
            real-world needs
          </span>{" "}
          and{" "}
          <span className="italic font-semibold text-violet-400">
            user expectations
          </span>
          .
        </p>
      </div>
    </div>

    {/* Bento Grid layout */}
    <div className="w-full flex flex-col items-center gap-4 overflow-hidden px-4 mt-4">
      {/* Row 1: Small tiles */}
      <div className="flex flex-wrap justify-center gap-4 w-full">
        <SmallTile src="/html.png" label="HTML" glow="#e44d26" />
        <SmallTile src="/css.png" label="CSS" glow="#264de4" />
        <SmallTile src="/js.png" label="JavaScript" glow="#f7df1e" />
        <SmallTile src="/ts.png" label="TypeScript" glow="#3178c6" />
        <SmallTile src="/react.png" label="React" glow="#61dafb" />
        <SmallTile src="/nextjs.png" label="NextJS" glow="#ffffff" />
        <SmallTile src="/nodejs.png" label="NodeJS" glow="#68a063" />
      </div>

      {/* Row 2 & 3 */}
      <div className="flex flex-wrap justify-center items-start gap-4 w-full mt-2">
        {/* Col 1 */}
        <div className="flex flex-col gap-4">
          <WideTile src="/mysql.png" label="MySQL" glow="#00758f" />
        </div>

        {/* Col 2 */}
        <LargeTile src="/mongodb.png" label="MongoDB" glow="#47a248" />

        {/* Col 3 */}
        <div className="flex flex-col gap-4">
          <WideTile src="/prisma.png" label="Prisma ORM" glow="#ffffff" />
          <div className="flex gap-4">
            <SmallTile src="/python.png" label="Python" glow="#3776ab" />
            <SmallTile src="/c.png" label="C#" glow="#68217a" />
          </div>
        </div>

        {/* Col 4 */}
        <LargeTile src="/postman.png" label="Postman" glow="#ff6c37" />

        {/* Col 5 */}
        <div className="flex flex-col gap-4">
          <SmallTile src="/tailwind.png" label="Tailwind" glow="#38bdf8" />
        </div>
      </div>
    </div>
  </motion.div>
);

export default Stack;
