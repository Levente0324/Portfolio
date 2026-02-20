import About from "@/components/aboutme";
import Copyright from "@/components/copyright";
import CustomCursor from "@/components/cursor";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects";
import Stack from "@/components/techstack";

export default function Home() {
  return (
    <div className="w-full h-full m-0 relative overflow-x-hidden">
      {/* ── AMBIENT LIGHT ORBS (fixed, full-page depth) ── */}
      {/* Deep purple — top left */}
      <div
        className="pointer-events-none fixed -top-48 -left-48 w-[700px] h-[700px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(109,40,217,0.32) 0%, rgba(76,29,149,0.18) 45%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      {/* Electric blue — top right */}
      <div
        className="pointer-events-none fixed -top-24 right-0 w-[500px] h-[500px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(29,78,216,0.14) 45%, transparent 70%)",
          filter: "blur(110px)",
        }}
      />
      {/* Warm amber — bottom right */}
      <div
        className="pointer-events-none fixed bottom-0 -right-24 w-[600px] h-[600px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.3) 0%, rgba(180,83,9,0.15) 45%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      {/* Deep purple — bottom left */}
      <div
        className="pointer-events-none fixed -bottom-24 -left-24 w-[500px] h-[500px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(88,28,135,0.28) 0%, rgba(59,7,100,0.14) 50%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      {/* Mid-page subtle blue accent */}
      <div
        className="pointer-events-none fixed top-[40%] left-[30%] w-[400px] h-[400px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="relative z-10">
        <CustomCursor />
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Footer />
        <Copyright />
      </div>
    </div>
  );
}
