import React, { useEffect, useRef } from "react";

/**
 * Dot + ring cursor.
 *  - dot follows the mouse instantly
 *  - ring follows with a smooth lag
 *  - ring grows over links / buttons / anything with .cursor-hover
 *  - only runs on real mouse devices (not touch) and when the user has
 *    not asked for reduced motion; otherwise the normal cursor stays
 *  - normal cursor is kept over text fields so typing feels natural
 */
const INTERACTIVE =
  'a, button, [role="button"], summary, select, input[type="submit"], .cursor-hover';
const TEXT_FIELD = 'input:not([type="submit"]), textarea';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100,
      raf = 0,
      seen = false;

    const setState = (cls, on) => ring.classList.toggle(cls, on);

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        rx = mx;
        ry = my;
        setState("is-hidden", false);
        dot.classList.remove("is-hidden");
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };

    const onOver = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const inText = !!t.closest(TEXT_FIELD);
      setState("is-hover", !inText && !!t.closest(INTERACTIVE));
      setState("is-text", inText);
      dot.classList.toggle("is-text", inText);
    };

    const onDown = () => setState("is-down", true);
    const onUp = () => setState("is-down", false);
    const onLeave = () => {
      ring.classList.add("is-hidden");
      dot.classList.add("is-hidden");
    };
    const onEnter = () => {
      if (!seen) return;
      ring.classList.remove("is-hidden");
      dot.classList.remove("is-hidden");
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("mouseenter", onEnter);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring is-hidden" aria-hidden="true">
        <div className="cursor-ring-inner" />
      </div>
      <div ref={dotRef} className="cursor-dot is-hidden" aria-hidden="true" />
    </>
  );
};

export default CustomCursor;
