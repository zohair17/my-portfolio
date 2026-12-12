"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, KeyRound } from "lucide-react";
import { DASHBOARDS, DEMO_LOGIN } from "../dashboards/data";

const ease = [0.22, 1, 0.36, 1];

// Film grain — a tiny SVG noise tile laid over the whole section.
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")";

// The hero's liquid-chrome gradient — used for the title and the frame rims,
// so this section speaks the same visual language as the rest of the site.
const CHROME =
  "linear-gradient(110deg,#8b93a1 0%,#f4f6f9 12%,#c7ccd6 26%,#565f6d 40%,#eef1f5 54%,#9aa2b1 68%,#454d59 82%,#f4f6f9 100%)";
// The site accent (scrollbar, glows): indigo → violet → fuchsia.
const AURORA = "linear-gradient(110deg,#6366f1 0%,#8b5cf6 50%,#d946ef 100%)";

function DemoPass({ className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-full border border-violet-400/30 bg-black/40 py-1.5 pl-1.5 pr-4 backdrop-blur-md ${className}`}
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full text-white"
        style={{ backgroundImage: AURORA }}
      >
        <KeyRound className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 sm:text-[11px]">
        Demo pass
      </span>
      <span className="font-mono text-[11px] text-violet-200 sm:text-xs">
        {DEMO_LOGIN.user} · {DEMO_LOGIN.pass}
      </span>
    </div>
  );
}

// One dashboard = one "scene": an ambient wash of its own colours behind, the
// app screen in a gold-rimmed frame that swings flat as it reaches the centre
// of the viewport, the sign-in screen floating in front, and the credits.
function Scene({ d, index, total }) {
  const ref = useRef(null);
  const flip = index % 2 === 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const rotateX = useTransform(p, [0, 0.42, 1], [24, 0, -8]);
  const rotateY = useTransform(p, [0, 0.42, 1], [flip ? 14 : -14, 0, flip ? -4 : 4]);
  const scale = useTransform(p, [0, 0.42, 1], [0.84, 1, 0.96]);
  const frameY = useTransform(p, [0, 1], ["6%", "-6%"]);
  const cardY = useTransform(p, [0, 1], ["40%", "-40%"]);
  const washY = useTransform(p, [0, 1], ["-12%", "12%"]);
  const glow = useTransform(p, [0.2, 0.42, 0.75], [0, 1, 0.2]);

  const rgb = d.accent;

  return (
    <article ref={ref} className="relative py-20 sm:py-28 lg:py-32">
      {/* ambient wash — the dashboard's own colours, blown out and blurred.
          Masked to fade out top and bottom so neighbouring scenes melt into
          each other instead of meeting on a hard edge. */}
      <motion.div
        aria-hidden
        style={{
          y: washY,
          maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
        }}
        className="pointer-events-none absolute inset-x-0 inset-y-[-10%] -z-10 overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={d.shot}
          alt=""
          loading="lazy"
          className="h-full w-full scale-125 object-cover opacity-[0.16] blur-[70px] saturate-150"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(60% 50% at ${flip ? "70%" : "30%"} 50%, rgba(${rgb},0.20), transparent 70%)`,
          }}
        />
      </motion.div>

      <div className="mx-auto grid w-full max-w-[96rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* ── the screen ── */}
        <div
          className={`relative lg:col-span-8 ${flip ? "lg:order-2" : "lg:order-1"}`}
          style={{ perspective: "1800px" }}
        >
          <motion.a
            href={d.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${d.name} dashboard`}
            style={{ rotateX, rotateY, scale, y: frameY, transformStyle: "preserve-3d" }}
            className="group relative block will-change-transform"
          >
            {/* light spill under the frame, peaks when the frame is flat */}
            <motion.div
              aria-hidden
              style={{ opacity: glow, background: `radial-gradient(closest-side, rgba(${rgb},0.55), transparent)` }}
              className="pointer-events-none absolute -inset-x-10 -bottom-16 h-40 blur-2xl"
            />

            {/* gold hairline rim */}
            <div className="relative rounded-[20px] p-[1px] shadow-[0_60px_140px_rgba(0,0,0,0.6)]" style={{ backgroundImage: CHROME }}>
              <div className="overflow-hidden rounded-[19px] bg-black">
                {/* window bar */}
                <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#0b0b0d] px-4 py-2.5">
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </span>
                  <span className="mx-auto truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-zinc-500 sm:text-[11px]">
                    {d.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </span>
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] sm:inline" style={{ color: `rgb(${rgb})` }}>
                    ● Live
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.shot}
                    alt={`${d.name} — ${d.category} dashboard`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
                  />
                  {/* sweeping light on hover */}
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-[1.1s] ease-out group-hover:left-[120%] group-hover:opacity-100" />
                  {/* hover call to action */}
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-500 group-hover:bg-black/40">
                    <span
                      className="inline-flex translate-y-3 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white opacity-0 shadow-[0_10px_40px_rgba(124,91,255,0.45)] transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      style={{ backgroundImage: AURORA }}
                    >
                      Enter dashboard <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* the sign-in screen, floating in front of the app */}
            <motion.div
              style={{ y: cardY, z: 60 }}
              className={`absolute -bottom-10 w-[38%] sm:-bottom-14 sm:w-[32%] ${flip ? "-left-3 sm:-left-8" : "-right-3 sm:-right-8"}`}
            >
              <div className="rounded-xl p-[1px] shadow-[0_30px_80px_rgba(0,0,0,0.7)]" style={{ backgroundImage: CHROME }}>
                <div className="overflow-hidden rounded-[11px] bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.login}
                    alt={`${d.name} — sign-in screen`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500 sm:text-[10px]">
                Sign-in
              </p>
            </motion.div>
          </motion.a>
        </div>

        {/* ── the credits ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease }}
          className={`relative pt-8 lg:col-span-4 lg:pt-0 ${flip ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"}`}
        >
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.4em] text-zinc-500">
            <span>
              Scene {String(index + 1).padStart(2, "0")}
              <span className="text-zinc-700"> / {String(total).padStart(2, "0")}</span>
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-violet-400/50 to-transparent" />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: `rgb(${rgb})` }}>
            {d.category}
          </p>
          <h3 className="mt-3 font-serif text-5xl font-medium leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-7xl">
            {d.name}
          </h3>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-zinc-400">{d.desc}</p>

          <ul className="mt-6 flex max-w-md flex-wrap gap-2">
            {d.features.map((f) => (
              <li
                key={f}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-300"
              >
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-start gap-3">
            <a
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(124,91,255,0.4)] transition-transform hover:-translate-y-0.5"
              style={{ backgroundImage: AURORA }}
            >
              Enter Dashboard
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" strokeWidth={2} />
            </a>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Opens the live app · sign in with the demo pass
            </span>
          </div>
        </motion.div>
      </div>
    </article>
  );
}

export default function DashboardsSection() {
  const headRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: headRef, offset: ["start end", "end start"] });
  // Letterbox bars close in while the title card holds the screen, like a
  // film starting, and open again before the first scene arrives.
  const bar = useTransform(scrollYProgress, [0.15, 0.38, 0.5, 0.68], ["0vh", "9vh", "9vh", "0vh"]);
  const titleScale = useTransform(scrollYProgress, [0, 0.45], [1.18, 1]);
  const titleBlur = useTransform(scrollYProgress, [0, 0.4], ["blur(14px)", "blur(0px)"]);

  return (
    <section
      id="dashboards"
      // Transparent, like every other section — the site-wide aurora
      // (layout.js) is the backdrop here too.
      className="relative isolate w-full overflow-hidden bg-transparent text-white"
    >
      {/* film grain over everything */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage: GRAIN,
          maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
      />

      {/* ── title card ── */}
      <div ref={headRef} className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 py-32 text-center">
        {/* soft letterbox shading pinned to the viewport edges — frames the
            title like a film without hiding the aurora behind it */}
        <motion.div aria-hidden style={{ height: bar }} className="pointer-events-none fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-black/70 to-transparent" />
        <motion.div aria-hidden style={{ height: bar }} className="pointer-events-none fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/70 to-transparent" />

        {/* slow light beam behind the title */}
        <div
          aria-hidden
          className="dash-beam pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[38rem] -translate-x-1/2 -translate-y-1/2"
          style={{ background: "conic-gradient(from 180deg at 50% 0%, transparent 42%, rgba(167,139,250,0.14) 50%, transparent 58%)" }}
        />

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.9em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.55em" }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease }}
          className="flex items-center gap-4 text-[11px] font-medium uppercase text-zinc-300"
        >
          <span className="h-px w-10 bg-white/30" />
          The Private Collection
          <span className="h-px w-10 bg-white/30" />
        </motion.p>

        <motion.h2
          style={{ scale: titleScale, filter: titleBlur, backgroundImage: CHROME, backgroundSize: "220% 100%" }}
          className="mt-8 animate-[chromeFlow_7s_linear_infinite] bg-clip-text font-serif text-[16vw] font-medium leading-[0.9] tracking-tight text-transparent sm:text-[11vw] lg:text-[9rem]"
        >
          Dashboards
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="mt-8 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          Five working admin products — hotels, clinics, wealth, property and teams.
          No recordings here: every one is live. Take the pass and step inside.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease }}
          className="mt-10"
        >
          <DemoPass />
        </motion.div>

        {/* the line-up, as opening credits */}
        <motion.ul
          initial="hide"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } } }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500 sm:text-[11px]"
        >
          {DASHBOARDS.map((d, i) => (
            <motion.li
              key={d.name}
              variants={{ hide: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="flex items-center gap-6"
            >
              {i > 0 && <span className="h-1 w-1 rotate-45 bg-violet-400/60" />}
              {d.name}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* ── the scenes ── */}
      <div className="relative z-10 pb-24">
        {DASHBOARDS.map((d, i) => (
          <Scene key={d.name} d={d} index={i} total={DASHBOARDS.length} />
        ))}
      </div>

      {/* ── hand-off card — the featured websites come straight after ── */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 pb-16 text-center">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-violet-400/60" />
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-500">Up next</p>
        <a
          href="#work"
          className="group inline-flex items-center gap-3 font-serif text-2xl italic text-zinc-300 transition-colors hover:text-white sm:text-3xl"
        >
          The websites
          <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-1" strokeWidth={1.5} />
        </a>
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-600">
          Every dashboard · designed &amp; built by Zohair Ahmed
        </p>
      </div>

      <style jsx>{`
        .dash-beam {
          animation: dashBeam 9s ease-in-out infinite alternate;
        }
        @keyframes dashBeam {
          from {
            transform: translate(-50%, -50%) rotate(-10deg);
            opacity: 0.6;
          }
          to {
            transform: translate(-50%, -50%) rotate(10deg);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .dash-beam {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
