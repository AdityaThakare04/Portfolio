import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import {assets} from "./assets/assets";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Layers,
  Smartphone,
  BarChart3,
  LayoutDashboard,
} from "lucide-react";
import { skills, projects, timeline, services, profile } from "./data";
import { Section, Rise, Tilt, Magnetic } from "./ui";
const total = Object.values(skills).reduce(
  (n, g) => n + Object.keys(g).length,
  0,
);
function Count({ to, label }) {
  const ref = useRef(),
    seen = useInView(ref, { once: true }),
    [v, set] = useState(0);
  useEffect(() => {
    if (seen) {
      const a = animate(0, to, {
        duration: 1.5,
        onUpdate: (n) => set(Math.round(n)),
      });
      return () => a.stop();
    }
  }, [seen]);
  return (
    <div ref={ref} className="glass p-4">
      <b className="block text-4xl font-d grad">{v}</b>
      <span className="text-sm">{label}</span>
    </div>
  );
}
export function About() {
  const [img, setImg] = useState(true);
  return (
    <Section id="about" title="About me">
      <div className="grid md:grid-cols-[18rem_1fr] gap-12 items-center">
        <div className="relative size-64 md:size-72 mx-auto p-1">
          <div className="ring-spin absolute inset-0 rounded-full" />
          <div className="relative size-full rounded-full overflow-hidden bg-zinc-900 grid place-items-center text-6xl font-d">
            {img ? (
              <img
                src={assets.aditya}
                alt="Aditya Thakare"
                loading="lazy"
                onError={() => setImg(false)}
                className="size-full object-cover"
              />
            ) : (
              "AT"
            )}
          </div>
        </div>
        <Rise className="space-y-4">
          <p className="text-lg">
            I'm a developer who enjoys both sides of a product: building the
            application and understanding the data it produces.
          </p>
          <p>
            <b className="text-white">Education:</b> BCA, Sandip University, 2026 and MCA, SPS MBA Institute, Sangamner, Pursuing.
          </p>
          <p>
            <b className="text-white">Career goal:</b> to join a team where I
            can ship full stack products and support decisions with data.
          </p>
          <div className="grid grid-cols-3 gap-3">
            <Count to={projects.length} label="Projects completed" />
            <Count to={6} label="Core technologies" />
            <Count to={total} label="Skills" />
          </div>
        </Rise>
      </div>
    </Section>
  );
}
export const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Object.entries(skills).map(([g, list]) => (
        <Rise key={g} className="glass p-6">
          <h3 className="text-xl mb-4">{g}</h3>
          {Object.entries(list).map(([n, v]) => (
            <div key={n} className="mb-3 text-sm">
              <div className="flex justify-between">
                <span>{n}</span>
                <span>{v}%</span>
              </div>
              <div className="h-1.5 rounded bg-white/10">
                <motion.div
                  className="h-full rounded bg-gradient-to-r from-violet-500 to-sky-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: v + "%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </Rise>
      ))}
    </div>
  </Section>
);
const hues = [
  "from-violet-700 to-blue-600",
  "from-fuchsia-700 to-violet-700",
  "from-emerald-700 to-sky-700",
  "from-amber-700 to-rose-700",
  "from-blue-800 to-cyan-600",
];
export const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((p, i) => (
        <Tilt
          key={p.name}
          className={`glass overflow-hidden group ${i === 0 ? "md:col-span-2" : ""}`}
        >
          <div className={`h-48 overflow-hidden bg-gradient-to-br ${hues[i]}`}>
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="size-full object-cover transition group-hover:scale-110"
              />
            ) : (
              <div className="size-full grid place-items-center text-5xl font-d text-white/80 transition group-hover:scale-125">
                {p.name.split(" ")[0]}
              </div>
            )}
          </div>
          <div className="p-6">
            <h3 className="text-2xl">{p.name}</h3>
            <p className="text-sm text-violet-300">{p.stack}</p>
            <p className="my-3">{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs rounded-full border border-white/15 px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-5 text-white">
              <a href={p.live} className="flex gap-2">
                <ExternalLink size={18} />
                Live Demo
              </a>
              <a href={p.repo} className="flex gap-2">
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        </Tilt>
      ))}
    </div>
  </Section>
);
export const Experience = () => (
  <Section id="experience" title="Experience and education">
    <div className="timeline relative pl-8">
      <div className="line absolute left-1 top-0 bottom-0 w-0.5 origin-top bg-gradient-to-b from-violet-500 to-sky-400" />
      {timeline.map(([k, t, d]) => (
        <Rise key={k} className="glass p-5 mb-5">
          <p className="text-sm text-violet-300">{k}</p>
          <h3 className="text-xl">{t}</h3>
          <p>{d}</p>
        </Rise>
      ))}
    </div>
  </Section>
);
const icons = [Code2, Layers, Smartphone, BarChart3, LayoutDashboard];
export const Services = () => (
  <Section id="services" title="Services">
    <div className="flex flex-wrap gap-5">
      {services.map(([t, d], i) => {
        const I = icons[i];
        return (
          <motion.div
            key={t}
            whileHover={{ y: -8 }}
            className="glass p-6 grow basis-72 hover:border-violet-400"
          >
            <I className="text-sky-300 mb-3" />
            <h3 className="text-xl">{t}</h3>
            <p>{d}</p>
          </motion.div>
        );
      })}
    </div>
  </Section>
);
export function Contact() {
  const send = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)}`;
  };
  return (
    <Section id="contact" title="Let’s talk">
      <div className="grid md:grid-cols-2 gap-10">
        <form onSubmit={send} className="space-y-4">
          {["name", "email", "subject"].map((n) => (
            <input
              key={n}
              name={n}
              type={n === "email" ? "email" : "text"}
              required
              aria-label={n}
              placeholder={n[0].toUpperCase() + n.slice(1)}
              className="field"
            />
          ))}
          <textarea
            name="message"
            required
            rows="5"
            aria-label="message"
            placeholder="Message"
            className="field"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full px-8 py-3 text-white bg-gradient-to-r from-violet-600 to-blue-600"
          >
            Open email to send
          </motion.button>
        </form>
        <div className="space-y-5 text-lg">
          <a className="flex gap-3" href={"mailto:" + profile.email}>
            <Mail />
            {profile.email}
          </a>
          <Magnetic href={profile.linkedin}>
            <span className="flex gap-2">
              <Linkedin />
              LinkedIn
            </span>
          </Magnetic>{" "}
          <Magnetic href={profile.github}>
            <span className="flex gap-2">
              <Github />
              GitHub
            </span>
          </Magnetic>
        </div>
      </div>
    </Section>
  );
}
