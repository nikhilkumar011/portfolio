"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { facts } from "@/lib/data";
import { FadeUp } from "./ui";

const EASE = [0.16, 1, 0.3, 1] as const;

const PARAGRAPH: { t: string; hl?: boolean }[] = [
  { t: "I'm Nikhil Kumar Tiwari, a Computer Science engineering student who enjoys taking ideas from concept to deployment." },
  { t: "The backend is my home —" },
  { t: "Java and Spring Boot,", hl: true },
  { t: "clean layered APIs, data modelling and the systems that keep products reliable. I also ship full-stack with" },
  { t: "React, Next.js and Node.js,", hl: true },
  { t: "and I build" },
  { t: "applied AI — LLMs, RAG pipelines and agentic apps", hl: true },
  { t: "that make software feel intelligent." },
];

function Word({ children, progress, range, hl }: { children: string; progress: MotionValue<number>; range: [number, number]; hl?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity, y }} className={`inline-block ${hl ? "font-serif text-[1.08em] italic text-spring-bright" : ""}`}>
        {children}
      </motion.span>
    </span>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const c = animate(0, to, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}+`;
      },
    });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {to}+
    </span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  const words: { w: string; hl?: boolean }[] = [];
  for (const seg of PARAGRAPH) for (const w of seg.t.split(" ")) words.push({ w, hl: seg.hl });
  const n = words.length;

  return (
    <section id="about" aria-labelledby="about-title" className="relative mx-auto max-w-7xl px-5 py-32 sm:px-8 sm:py-44">
      <h2 id="about-title" className="sr-only">
        About
      </h2>

      <div ref={ref}>
        <p className="sr-only">{PARAGRAPH.map((p) => p.t).join(" ")}</p>
        <p aria-hidden className="text-[clamp(1.6rem,3.6vw,3.1rem)] leading-tight font-medium tracking-tight">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / n, Math.min(1, (i + 4) / n)]} hl={w.hl}>
              {w.w}
            </Word>
          ))}
        </p>
      </div>

      <div className="mt-24 grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <FadeUp className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-muted">
          <p>
            That&apos;s shown up in projects ranging from a <span className="text-fg">LeetCode-style coding platform</span> to a{" "}
            <span className="text-fg">visitor management system</span> with QR-based entry and workflow automation, and a{" "}
            <span className="text-fg">multi-agent AI platform</span> running across microservices.
          </p>
          <p>
            Alongside that I keep going deeper into{" "}
            <span className="text-fg">AI/ML fundamentals, retrieval systems, data structures and system design</span> — the foundations
            behind robust software and intelligent experiences.
          </p>
        </FadeUp>

        <dl className="border-b border-line">
          {facts.map((f, i) => (
            <div key={f.label} className="group relative grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-5 sm:grid-cols-[9rem_1fr]">
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left bg-line-strong"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
              />
              <motion.dt
                className="text-sm text-muted"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.08 }}
              >
                {f.label}
              </motion.dt>
              <motion.dd
                className="flex items-baseline gap-3 text-lg font-medium tracking-tight sm:text-xl"
                initial={{ opacity: 0, x: -10, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.22 + i * 0.08 }}
              >
                {f.count ? (
                  <>
                    <span className="text-3xl font-semibold text-fg sm:text-4xl">
                      <Counter to={f.count} />
                    </span>
                    <span className="text-muted">{f.value}</span>
                  </>
                ) : (
                  <>
                    <span
                      aria-hidden
                      className="size-1.5 shrink-0 translate-y-[-0.2em] rounded-full bg-spring-bright transition-transform duration-300 group-hover:scale-150"
                    />
                    {f.value}
                  </>
                )}
              </motion.dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
