import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
export const Section = ({ id, title, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-5 py-24 scroll-mt-10">
    <h2 className="reveal text-4xl md:text-6xl mb-12">{title}</h2>
    {children}
  </section>
);
export const Rise = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);
export function Magnetic({ children, primary, ...props }) {
  const x = useSpring(0),
    y = useSpring(0);
  return (
    <motion.a
      {...props}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.x - r.width / 2) * 0.3);
        y.set((e.clientY - r.y - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block rounded-full px-7 py-3 font-semibold ${primary ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white" : "glass !rounded-full"}`}
    >
      {children}
    </motion.a>
  );
}
export function Tilt({ children, className }) {
  const x = useSpring(0),
    y = useSpring(0);
  return (
    <motion.article
      style={{ rotateX: x, rotateY: y, transformPerspective: 900 }}
      className={className}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        y.set(((e.clientX - r.x) / r.width - 0.5) * 12);
        x.set(-((e.clientY - r.y) / r.height - 0.5) * 12);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.article>
  );
}
export function Cursor() {
  const x = useMotionValue(-500),
    y = useMotionValue(-500),
    sx = useSpring(x),
    sy = useSpring(y);
  useEffect(() => {
    const m = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    addEventListener("pointermove", m);
    return () => removeEventListener("pointermove", m);
  }, []);
  return (
    <div className="hidden md:block pointer-events-none">
      <motion.div
        style={{ x: sx, y: sy }}
        className="fixed -left-48 -top-48 size-96 rounded-full bg-violet-600/15 blur-3xl z-0"
      />
      <motion.div
        style={{ x, y }}
        className="fixed -left-1.5 -top-1.5 size-3 rounded-full bg-white mix-blend-difference z-[99]"
      />
    </div>
  );
}
