"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  motionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { stackStages, type StackItem } from "@/lib/data";

const N = stackStages.length;
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);
const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

const ENTER_END = 0.32;
const EXIT_START = 0.7;
const HANDOFF = 0.94;

const GLOW: Record<string, string> = {
  // One accent across the whole site: the glow only breathes in intensity between stages.
  lang: "rgba(109,179,63,0.12)",
  frontend: "rgba(109,179,63,0.15)",
  backend: "rgba(109,179,63,0.22)",
  ai: "rgba(143,214,98,0.16)",
  data: "rgba(109,179,63,0.13)",
  ship: "rgba(109,179,63,0.16)",
  core: "rgba(143,214,98,0.18)",
};

function LlmGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none" strokeLinecap="round">
      <g stroke="var(--color-spring-bright)" strokeWidth="2.2" strokeOpacity="0.6">
        <path d="M14 20 32 12l18 8M14 20l18 12 18-12M14 20v24l18 8 18-8V20M32 32v20" />
      </g>
      <g fill="var(--color-spring-bright)">
        <circle cx="32" cy="12" r="4" />
        <circle cx="14" cy="20" r="4" />
        <circle cx="50" cy="20" r="4" />
        <circle cx="32" cy="32" r="5" fill="#c6f0a6" />
        <circle cx="14" cy="44" r="4" />
        <circle cx="50" cy="44" r="4" />
        <circle cx="32" cy="52" r="4" />
      </g>
    </svg>
  );
}

const CONCEPT: Record<string, ReactNode> = {
  dsa: (
    <>
      <path d="M32 16 18 32M32 16l14 16M18 32l-7 16M18 32l7 16M46 32l7 16" />
      <circle cx="32" cy="14" r="5" fill="currentColor" />
      <circle cx="18" cy="32" r="4.5" />
      <circle cx="46" cy="32" r="4.5" />
      <circle cx="11" cy="50" r="4" />
      <circle cx="25" cy="50" r="4" />
      <circle cx="53" cy="50" r="4" />
    </>
  ),
  dbms: (
    <>
      <ellipse cx="32" cy="15" rx="18" ry="6" />
      <path d="M14 15v34c0 3.3 8 6 18 6s18-2.7 18-6V15" />
      <path d="M14 27c0 3.3 8 6 18 6s18-2.7 18-6M14 38c0 3.3 8 6 18 6s18-2.7 18-6" />
    </>
  ),
  net: (
    <>
      <path d="M32 32 14 16M32 32l18-16M32 32 14 48M32 32l18 16" />
      <circle cx="32" cy="32" r="6" fill="currentColor" />
      <rect x="8" y="10" width="12" height="12" rx="3" />
      <rect x="44" y="10" width="12" height="12" rx="3" />
      <rect x="8" y="42" width="12" height="12" rx="3" />
      <rect x="44" y="42" width="12" height="12" rx="3" />
    </>
  ),
  sys: (
    <>
      <rect x="22" y="8" width="20" height="11" rx="3" />
      <path d="M32 19v7M14 26h36M14 26v6M32 26v6M50 26v6" />
      <rect x="6" y="32" width="16" height="11" rx="3" />
      <rect x="24" y="32" width="16" height="11" rx="3" />
      <rect x="42" y="32" width="16" height="11" rx="3" />
      <path d="M14 43v5M32 43v5M50 43v5M10 48h44" />
      <ellipse cx="32" cy="54" rx="10" ry="3.5" />
    </>
  ),
};

function ConceptGlyph({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} text-spring-bright`}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {CONCEPT[id]}
    </svg>
  );
}

function Logo({ item, className }: { item: StackItem; className: string }) {
  if (item.glyph === "llm") return <LlmGlyph className={className} />;
  if (item.glyph) return <ConceptGlyph id={item.glyph} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.icon} alt="" aria-hidden draggable={false} className={`${className} ${item.invert ? "invert" : ""}`} />
  );
}

type Delta = { dx: MotionValue<number>; dy: MotionValue<number>; s: MotionValue<number> };

function Tile({
  item,
  stage,
  idx,
  count,
  progress,
  delta,
  reduce,
  tileRef,
}: {
  item: StackItem;
  stage: number;
  idx: number;
  count: number;
  progress: MotionValue<number>;
  delta: Delta | undefined;
  reduce: boolean;
  tileRef: (el: HTMLDivElement | null) => void;
}) {
  const first = stage === 0;
  const last = stage === N - 1;
  const lag = (idx / Math.max(1, count - 1)) * 0.1;
  const side = idx - (count - 1) / 2;

  const local = useTransform(() => progress.get() * N - stage);

  const enter = useTransform(() => (first ? 1 : easeOut(clamp01((local.get() - lag * 0.6) / (ENTER_END - lag * 0.6)))));
  const exit = useTransform(() =>
    last ? 0 : easeInOut(clamp01((local.get() - EXIT_START - lag * 0.4) / (HANDOFF - EXIT_START - lag * 0.4))),
  );
  const drift = useTransform(() => clamp01((local.get() - ENTER_END) / (EXIT_START - ENTER_END)));

  const x = useTransform(() => {
    if (reduce) return 0;
    const e = enter.get();
    return (1 - e) * side * 90 + exit.get() * (delta?.dx.get() ?? 0);
  });
  const y = useTransform(() => {
    if (reduce) return 0;
    const e = enter.get();
    const float = -drift.get() * (12 + (idx % 3) * 8) * (1 - exit.get());
    return (1 - e) * 160 + float + exit.get() * (delta?.dy.get() ?? 0);
  });
  const scale = useTransform(() => {
    const e = enter.get();
    const s = delta?.s.get() ?? 0.3;
    const base = reduce ? 1 : 0.55 + 0.45 * e;
    return base + (s - base) * exit.get();
  });
  const rotate = useTransform(() => (reduce ? 0 : (1 - enter.get()) * (idx % 2 ? 14 : -14) + drift.get() * (idx % 2 ? 2 : -2)));
  const opacity = useTransform(() => {
    const l = local.get();
    if (!last && l >= 1) return 0;
    const e = enter.get();
    const handoff = last ? 1 : 1 - clamp01((l - HANDOFF) / (1 - HANDOFF));
    return Math.min(e * 1.4, 1) * handoff;
  });
  const filter = useTransform(() => (reduce ? "none" : `blur(${((1 - enter.get()) * 10).toFixed(2)}px)`));
  const labelOpacity = useTransform(() => clamp01(1 - exit.get() * 3));

  return (
    <li className="pb-9 sm:pb-10">
      <div ref={tileRef} className={`relative ${count > 3 ? "size-20 sm:size-24 xl:size-28" : "size-24 sm:size-32 xl:size-40"}`}>
        <motion.div
          style={{ x, y, scale, rotate, opacity, filter }}
          className="absolute inset-0 flex items-center justify-center rounded-[28px] border border-line-strong bg-card shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] will-change-transform sm:rounded-[34px] xl:rounded-[40px]"
        >
          <span
            aria-hidden
            className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]"
          />
          <Logo item={item} className="relative size-[50%]" />
          <motion.span
            style={{ opacity: labelOpacity }}
            className="absolute top-[calc(100%+0.75rem)] left-1/2 w-28 -translate-x-1/2 text-center text-sm leading-tight font-medium text-fg/90 sm:w-40 sm:text-base"
          >
            {item.name}
          </motion.span>
        </motion.div>
      </div>
    </li>
  );
}

function TraySlot({ item, stage, progress, slotRef }: { item: StackItem; stage: number; progress: MotionValue<number>; slotRef: (el: HTMLLIElement | null) => void }) {
  const opacity = useTransform(() => clamp01((progress.get() * N - stage - HANDOFF) / (1 - HANDOFF)));
  return (
    <li ref={slotRef} className="relative size-8 sm:size-10">
      <span className="absolute inset-0 rounded-lg border border-dashed border-line sm:rounded-xl" />
      <motion.span style={{ opacity }} className="absolute inset-0 flex items-center justify-center rounded-lg border border-line bg-card sm:rounded-xl">
        <Logo item={item} className="size-[55%]" />
      </motion.span>
    </li>
  );
}

function StageCopy({ stage, progress }: { stage: number; progress: MotionValue<number> }) {
  const s = stackStages[stage];
  const local = useTransform(() => progress.get() * N - stage);
  const opacity = useTransform(() => {
    const l = local.get();
    const a = stage === 0 ? 1 : clamp01((l + 0.05) / 0.2);
    const b = stage === N - 1 ? 1 : 1 - clamp01((l - 0.8) / 0.15);
    return Math.min(a, b);
  });
  const y = useTransform(() => {
    const l = local.get();
    if (l < 0.2 && stage !== 0) return (0.2 - l) * 60;
    if (l > 0.8 && stage !== N - 1) return -(l - 0.8) * 60;
    return 0;
  });
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 top-0" aria-hidden>
      <p className="text-2xl font-medium tracking-tight">{s.title}</p>
      <p className="mt-2 max-w-sm leading-relaxed text-muted">{s.line}</p>
      {s.tags && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {s.tags.map((t) => (
            <li key={t} className="rounded-full border border-spring/30 bg-spring/10 px-2.5 py-0.5 text-xs text-fg/85">
              {t}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 400, damping: 50, mass: 0.2, restDelta: 0.0005 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === s ? prev : s));
  });

  const tileEls = useRef(new Map<string, HTMLDivElement>());
  const slotEls = useRef(new Map<string, HTMLLIElement>());
  const deltas = useRef(new Map<string, Delta>());
  for (const [si, st] of stackStages.entries())
    for (const it of st.items)
      if (!deltas.current.has(`${si}:${it.name}`))
        deltas.current.set(`${si}:${it.name}`, { dx: motionValue(0), dy: motionValue(0), s: motionValue(0.3) });

  const measureRef = useRef<() => void>(() => {});

  useEffect(() => {
    measureRef.current();
  }, [active]);

  useIsoLayoutEffect(() => {
    const measure = () => {
      for (const [key, tile] of tileEls.current) {
        const slot = slotEls.current.get(key.slice(key.indexOf(":") + 1));
        const d = deltas.current.get(key);
        if (!slot || !d) continue;
        const a = tile.getBoundingClientRect();
        const b = slot.getBoundingClientRect();
        d.dx.set(b.left + b.width / 2 - (a.left + a.width / 2));
        d.dy.set(b.top + b.height / 2 - (a.top + a.height / 2));
        d.s.set(b.width / a.width);
      }
    };
    measureRef.current = measure;
    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const bar = useTransform(progress, [0, 1], [0, 1]);
  // One slot per tool: a tool that reappears later (Java, Python) flies back into its existing slot.
  const seen = new Set<string>();
  const trayItems = stackStages
    .slice(0, N - 1)
    .flatMap((s, si) => s.items.map((item) => ({ item, si })))
    .filter(({ item }) => (seen.has(item.name) ? false : (seen.add(item.name), true)));

  return (
    <section id="skills" ref={ref} aria-labelledby="skills-title" className="relative" style={{ height: `${N * 75 + 25}vh` }}>
      <ul className="sr-only">
        {stackStages.map((s) => (
          <li key={s.id}>
            {s.title}: {s.items.map((i) => i.name).join(", ")}
            {s.tags ? ` (${s.tags.join(", ")})` : ""}
          </li>
        ))}
      </ul>

      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          animate={{ backgroundColor: GLOW[stackStages[active].id] }}
          transition={{ duration: 0.6 }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-rows-[auto_1fr_auto] gap-6 px-5 pt-24 pb-8 sm:px-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:pt-28">
          <div className="flex flex-col justify-center">
            <h2 id="skills-title" className="text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
              What I build <span className="font-serif font-normal italic text-spring-bright">with.</span>
            </h2>

            <ol className="mt-8 hidden space-y-1 lg:block" aria-hidden>
              {stackStages.map((s, i) => (
                <li key={s.id} className="flex items-center gap-3 py-1">
                  <span
                    className="h-px bg-fg transition-[width,opacity] duration-300"
                    style={{ width: i === active ? 28 : 10, opacity: i === active ? 1 : i < active ? 0.5 : 0.2 }}
                  />
                  <span className={`text-sm transition-colors duration-300 ${i === active ? "text-fg" : i < active ? "text-muted" : "text-dim"}`}>
                    {s.title}
                  </span>
                </li>
              ))}
            </ol>

            <div className="relative mt-6 h-[7.5rem] lg:mt-10">
              {stackStages.map((s, i) => (
                <StageCopy key={s.id} stage={i} progress={progress} />
              ))}
            </div>
          </div>

          <div className="relative" aria-hidden>
            {stackStages.map((s, si) => (
              <ul
                key={s.id}
                className={`absolute inset-0 grid content-center justify-center justify-items-center ${
                  s.items.length % 2 === 0 && s.items.length < 6 ? "grid-cols-[repeat(2,auto)]" : "grid-cols-[repeat(3,auto)]"
                } gap-x-8 gap-y-5 sm:gap-x-14 sm:gap-y-6 xl:gap-x-20`}
              >
                {s.items.map((item, idx) => (
                  <Tile
                    key={item.name}
                    item={item}
                    stage={si}
                    idx={idx}
                    count={s.items.length}
                    progress={progress}
                    delta={deltas.current.get(`${si}:${item.name}`)}
                    reduce={reduce}
                    tileRef={(el) => {
                      if (el) tileEls.current.set(`${si}:${item.name}`, el);
                      else tileEls.current.delete(`${si}:${item.name}`);
                    }}
                  />
                ))}
              </ul>
            ))}
          </div>

          <div className="flex items-center gap-4 lg:col-span-2" aria-hidden>
            <span className="shrink-0 text-xs text-dim">Toolbox</span>
            <ul className="flex flex-1 flex-wrap items-center gap-1.5 sm:gap-2">
              {trayItems.map(({ item, si }) => (
                <TraySlot
                  key={item.name}
                  item={item}
                  stage={si}
                  progress={progress}
                  slotRef={(el) => {
                    if (el) slotEls.current.set(item.name, el);
                    else slotEls.current.delete(item.name);
                  }}
                />
              ))}
            </ul>
            <div className="hidden h-px w-40 shrink-0 bg-line sm:block">
              <motion.div className="h-full origin-left bg-spring" style={{ scaleX: bar }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
