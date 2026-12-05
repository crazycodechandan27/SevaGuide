"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  '[role="button"]',
  '[role="option"]',
  '[role="menuitem"]',
  "select",
  "summary",
  "label[for]",
  'input[type="submit"]',
  'input[type="button"]',
  'input[type="reset"]',
  'input[type="checkbox"]',
  'input[type="radio"]',
  ".card",
  '[data-cursor="interactive"]',
].join(", ");

const TEXT_INPUT_SELECTOR = [
  'input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"])',
  "textarea",
  '[contenteditable="true"]',
].join(", ");

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hoverTargetRef = useRef<HTMLElement | null>(null);
  const rafId = useRef<number | null>(null);
  const hasMoved = useRef(false);

  // Detect fine pointer (mouse) and reduced motion preference
  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const shouldEnable = pointerQuery.matches && !motionQuery.matches;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.documentElement.classList.add("has-custom-cursor");
      } else {
        document.documentElement.classList.remove("has-custom-cursor");
        setVisible(false);
      }
    };

    updateEnabled();
    pointerQuery.addEventListener("change", updateEnabled);
    motionQuery.addEventListener("change", updateEnabled);

    return () => {
      pointerQuery.removeEventListener("change", updateEnabled);
      motionQuery.removeEventListener("change", updateEnabled);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  // Mouse tracking & smooth requestAnimationFrame trailing loop
  useEffect(() => {
    if (!enabled) return;

    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let targetX = mousePos.current.x;
      let targetY = mousePos.current.y;

      // Subtle magnetic pull on compact interactive elements (buttons/links, not large cards)
      const el = hoverTargetRef.current;
      if (el && !el.classList.contains("card")) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.width < 260 && rect.height < 90) {
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const pullX = Math.max(-6, Math.min(6, (centerX - targetX) * 0.14));
          const pullY = Math.max(-6, Math.min(6, (centerY - targetY) * 0.14));
          targetX += pullX;
          targetY += pullY;
        }
      }

      // Frame-rate independent exponential smoothing
      const ease = 1 - Math.exp(-14 * dt);
      ringPos.current.x += (targetX - ringPos.current.x) * ease;
      ringPos.current.y += (targetY - ringPos.current.y) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!hasMoved.current) {
        hasMoved.current = true;
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
      }

      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const textInput = target.closest(TEXT_INPUT_SELECTOR);
      if (textInput) {
        setIsTextInput(true);
        setIsHovering(false);
        hoverTargetRef.current = null;
        return;
      }

      setIsTextInput(false);
      const interactive = target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (interactive) {
        setIsHovering(true);
        hoverTargetRef.current = interactive;
      } else {
        setIsHovering(false);
        hoverTargetRef.current = null;
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      setVisible(false);
      setIsHovering(false);
      setIsPressed(false);
      hoverTargetRef.current = null;
    };
    const handleBlur = () => {
      setVisible(false);
      setIsPressed(false);
      hoverTargetRef.current = null;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleBlur);

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleBlur);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const isVisible = visible && !isTextInput;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer trailing ring (positioned at cursor center, never scaled directly) */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 will-change-transform transition-opacity duration-200 ease-out ${
          !isVisible ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className={`rounded-full flex items-center justify-center origin-center transition-[width,height,background-color,border-color,transform] duration-200 ease-out ${
            isHovering
              ? "w-11 h-11 bg-teal-500/15 border border-teal-500/80 shadow-sm shadow-teal-500/10 backdrop-blur-[1px]"
              : "w-8 h-8 bg-transparent border border-teal-600/45"
          } ${isPressed ? "scale-[0.86]" : "scale-100"}`}
        >
          <ArrowUpRight
            className={`w-4 h-4 text-teal-600 transition-all duration-200 ${
              isHovering ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
            strokeWidth={2.25}
          />
        </div>
      </div>

      {/* Inner precision dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 will-change-transform transition-opacity duration-150 ease-out ${
          !isVisible || isHovering ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className={`w-2 h-2 rounded-full bg-teal-600 origin-center transition-transform duration-150 ease-out ${
            isHovering ? "scale-50" : isPressed ? "scale-75" : "scale-100"
          }`}
        />
      </div>
    </div>
  );
}
