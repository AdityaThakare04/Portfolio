import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
const links = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
export default function Nav() {
  const [on, setOn] = useState("home"),
    [open, setOpen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      el && o.observe(el);
    });
    return () => o.disconnect();
  }, []);
  const items = (k) =>
    links.map((l) => {
      const id = l.toLowerCase();
      return (
        <a
          key={l}
          href={"#" + id}
          onClick={() => setOpen(false)}
          className="relative px-4 py-2 text-sm"
        >
          {on === id && (
            <motion.span
              layoutId={k}
              className="absolute inset-0 rounded-full bg-violet-500/30"
            />
          )}
          <span className="relative">{l}</span>
        </a>
      );
    });
  return (
    <nav className="fixed top-4 inset-x-4 z-50 mx-auto max-w-2xl glass px-3 py-2">
      <div className="hidden md:flex justify-between">{items("d")}</div>
      <div className="md:hidden flex justify-between items-center">
        <b className="font-d text-white">AT</b>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden overflow-hidden flex flex-col"
          >
            {items("m")}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
