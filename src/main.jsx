import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./index.css";
import Nav from "./Nav";
import Hero from "./Hero";
import { Cursor } from "./ui";
import {
  About,
  Skills,
  Projects,
  Experience,
  Services,
  Contact,
} from "./Sections";
gsap.registerPlugin(ScrollTrigger);
function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return () => clearTimeout(t);
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (s) => lenis.raf(s * 1000);
    gsap.ticker.add(tick);
    const ctx = gsap.context(() => {
      gsap.utils
        .toArray(".reveal")
        .forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 100% 0 0)",
            duration: 1,
            scrollTrigger: { trigger: el, start: "top 85%" },
          }),
        );
      gsap.to(".parallax", {
        yPercent: 60,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".line", {
        scaleY: 0,
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 75%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    });
    return () => {
      clearTimeout(t);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] bg-[#08070d] grid place-items-center"
          >
            <motion.b
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: 360 }}
              transition={{ duration: 1 }}
              className="text-7xl font-d grad"
            >
              AT
            </motion.b>
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor />
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <footer className="text-center py-8 text-sm">
        © {new Date().getFullYear()} Aditya Thakare
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
