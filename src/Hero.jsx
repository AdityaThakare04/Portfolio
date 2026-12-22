import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { roles } from "./data";
import { Magnetic } from "./ui";
import { assets } from "./assets/assets";

const Scene = lazy(() => import("./Scene"));

function Typing() {
  const [s, set] = useState({ i: 0, n: 0, del: false });

  useEffect(() => {
    const w = roles[s.i],
      full = s.n === w.length;
    const t = setTimeout(
      () =>
        set(
          !s.del && full
            ? { ...s, del: true }
            : s.del && !s.n
              ? { i: (s.i + 1) % roles.length, n: 0, del: false }
              : { ...s, n: s.n + (s.del ? -1 : 1) },
        ),
      !s.del && full ? 1500 : s.del ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [s]);

  return (
    <p className="h-8 text-xl text-sky-300">
      {roles[s.i].slice(0, s.n)}
      <span className="animate-pulse">|</span>
    </p>
  );
}

function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const resumes = [
    ["Data Analyst Resume", assets.dataResume],
    ["Software Developer Resume", assets.softwareResume],
  ];

  return (
    <div
      className="relative inline-block"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) && setOpen(false)
      }
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="glass !rounded-full px-7 py-3 font-semibold"
      >
        Download Resume
      </button>

      {open && (
        <div className="absolute left-0 bottom-full pt-2 z-20">
          <div className="glass w-64 p-2 !bg-[#14111f]">
            {resumes.map(([label, file]) => (
              <a
                key={label}
                href={file}
                download
                className="block rounded-xl px-4 py-3 hover:bg-violet-500/30"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <header
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="parallax absolute -top-20 -left-20 size-96 rounded-full bg-violet-700/30 blur-3xl" />
      <div className="parallax absolute bottom-0 right-0 size-96 rounded-full bg-blue-700/25 blur-3xl" />
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <div className="relative max-w-6xl mx-auto w-full px-5">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-tight">
          {["Hi, I'm", "Aditya Thakare"].map((l, i) => (
            <span key={l} className="block overflow-hidden pb-2">
              <motion.span
                className={`block ${i ? "grad" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.5 + i * 0.15, duration: 0.8 }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="space-y-4 mt-4"
        >
          <p className="text-lg text-white">
            Full Stack Developer | Data Analyst
          </p>
          <Typing />
          <p className="max-w-xl">
            I build web applications with React and the MERN stack, and turn raw
            data into clear dashboards with Python and Power BI.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Magnetic primary href="#projects">
              View My Work
            </Magnetic>
            <ResumeMenu />
          </div>
        </motion.div>
      </div>
    </header>
  );
}