import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
      }
    };

    const loop = () => {
      // gentler easing so the ring trails smoothly, not jerkily
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
      }
      requestAnimationFrame(loop);
    };
    const raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", move, { passive: true });

    const onEnter = (e) => {
      if (e.target.closest?.("[data-cursor-hover]")) setHovering(true);
    };
    const onLeave = (e) => {
      if (e.target.closest?.("[data-cursor-hover]")) setHovering(false);
    };
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ opacity: hovering ? 0 : 1 }} />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          width: hovering ? 52 : 34,
          height: hovering ? 52 : 34,
          background: hovering ? "#FFFFFF" : "transparent",
        }}
      />
    </>
  );
}
