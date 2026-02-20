"use client";

import React, { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const rafId = useRef<number>(0);
  const mouse = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });

  useEffect(() => {
    setMounted(true);

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    // Walk up the DOM from the event target to find an interactive ancestor
    const getInteractiveAncestor = (el: EventTarget | null): boolean => {
      let node = el instanceof Node ? el : null;
      while (node && node !== document.body) {
        if (node instanceof HTMLElement) {
          const tag = node.tagName.toLowerCase();
          if (
            ["a", "button", "input", "textarea", "select", "label"].includes(
              tag,
            )
          )
            return true;
          const role = node.getAttribute("role");
          if (role === "button" || role === "link") return true;
        }
        node = node.parentNode;
      }
      return false;
    };

    const setHover = (active: boolean) => {
      if (!ringRef.current) return;
      if (active) {
        ringRef.current.style.width = "44px";
        ringRef.current.style.height = "44px";
        ringRef.current.style.borderColor = "rgba(167,139,250,0.9)";
        ringRef.current.style.background = "rgba(167,139,250,0.08)";
      } else {
        ringRef.current.style.width = "30px";
        ringRef.current.style.height = "30px";
        ringRef.current.style.borderColor = "rgba(167,139,250,0.4)";
        ringRef.current.style.background = "transparent";
      }
    };

    const onEnter = (e: MouseEvent) =>
      setHover(getInteractiveAncestor(e.target));
    const onLeave = (e: MouseEvent) => {
      // Only reset if we're leaving an interactive element and not entering another
      if (
        getInteractiveAncestor(e.target) &&
        !getInteractiveAncestor(e.relatedTarget)
      ) {
        setHover(false);
      }
    };

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.13;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.13;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`;
      }
      rafId.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: "30px",
          height: "30px",
          border: "1.5px solid rgba(167,139,250,0.4)",
          background: "transparent",
          transition:
            "width 150ms ease, height 150ms ease, border-color 150ms ease, background 150ms ease",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: "5px",
          height: "5px",
          background: "rgba(167,139,250,1)",
          boxShadow: "0 0 8px rgba(167,139,250,0.9)",
          willChange: "transform",
        }}
      />
    </>
  );
};

export default CustomCursor;
