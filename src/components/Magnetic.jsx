import { useRef } from "react";
import { motion } from "framer-motion";

export default function Magnetic({ children, className = "", as = "div", strength = 0.35, href, type, onClick, to, ...props }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  const Comp = typeof as === "string" ? motion[as] : motion.create(as);

  return (
    <Comp
      ref={ref}
      data-cursor-hover
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      href={href}
      to={to}
      type={type}
      onClick={onClick}
      style={{ transition: "transform 0.25s cubic-bezier(.2,.9,.3,1)" }}
      {...props}
    >
      {children}
    </Comp>
  );
}
