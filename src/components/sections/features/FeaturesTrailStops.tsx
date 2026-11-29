import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { backOut } from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Stop = { title: string; description?: string; imageSrc: string; imageAlt?: string };

type FeaturesTrailStopsProps = {
  label?: string;
  title: string;
  description?: string;
  items: Stop[];
  marker?: { imageSrc: string; cutout?: boolean };
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-8, 6, -10, 12, -6, 9];
const LANES = ["lg:ml-[68%]", "lg:ml-[30%]", "lg:ml-[56%]", "lg:ml-[10%]", "lg:ml-[72%]", "lg:ml-[38%]"];

const smooth = (pts: { x: number; y: number }[]) => {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p2.x},${p2.y}`;
  }
  return d;
};

const StopCard = ({ item, index, shown }: { item: Stop; index: number; shown: boolean }) => {
  const tilt = TILTS[index % TILTS.length];
  const longest = Math.max(5, ...item.title.split(/\s+/).map((word) => word.length));
  const hidden = { opacity: 0, scale: 0.8, rotate: tilt * 2 };
  const visible = { opacity: 1, scale: 1, rotate: 0 };
  const pop = (delay: number) => ({ duration: 0.45, ease: backOut(2.2), delay });

  return (
    <div
      data-stop
      className={cn(
        "relative z-10 flex w-[46vw] flex-col items-center [container-type:inline-size] lg:w-[clamp(11rem,14vw,16rem)]",
        LANES[index % LANES.length],
        index % 2 ? "self-end lg:self-auto" : "self-start lg:self-auto"
      )}
    >
      <NudgeOnLeave rotate={tilt * 0.5} className="flex w-full flex-col items-center">
      <motion.div initial={false} animate={shown ? visible : hidden} transition={pop(0)} className="w-full">
          <div data-stop-photo className="aspect-[14/17] w-full overflow-hidden rounded-[var(--radius)]">
            <Media src={item.imageSrc} alt={item.imageAlt || ""} aria-hidden={!item.imageAlt} loading="lazy" decoding="async" draggable={false} className="size-full object-cover" />
          </div>
      </motion.div>
      <motion.h3
        initial={false}
        animate={shown ? { opacity: 1, scale: 1, rotate: tilt * 0.5 } : { opacity: 0, scale: 0.6, rotate: tilt * 2 }}
        transition={pop(0.08)}
        style={{ fontSize: `min(calc(var(--text-h3)*0.8), ${(100 / (longest * 0.72 + 0.9)).toFixed(2)}cqw)` }}
        className="-mt-[0.9em] max-w-full text-center font-[family-name:var(--font-display,var(--font-heading))] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*2)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill] [overflow-wrap:anywhere]"
      >
        {item.title}
      </motion.h3>
      </NudgeOnLeave>
      {item.description && (
        <motion.p
          initial={false}
          animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
          className="mt-[0.5em] text-center text-[length:var(--text-body)] leading-[1.2] lg:hidden"
        >
          {item.description}
        </motion.p>
      )}
    </div>
  );
};

const FeaturesTrailStops = ({ label, title, description, items, marker: markerImage, edges = "both", topColor = "var(--background)", ariaLabel, className }: FeaturesTrailStopsProps) => {
  const areaRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const thresholds = useRef<number[]>([]);
  const pathLength = useRef(0);
  const reduce = useReducedMotion();
  const [geo, setGeo] = useState({ d: "", w: 0, h: 0 });
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({ target: areaRef, offset: [[0, 0.4], [1, 0.6]] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const measure = () => {
      const box = area.getBoundingClientRect();
      const pts = Array.from(area.querySelectorAll("[data-stop-photo]")).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      if (!pts.length) return;
      const lead = { x: box.width * 0.5, y: 0 };
      const tail = { x: pts[pts.length - 1].x > box.width / 2 ? box.width * 0.2 : box.width * 0.8, y: box.height };
      setGeo({ d: smooth([lead, ...pts, tail]), w: box.width, h: box.height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    return () => observer.disconnect();
  }, [items.length]);

  const place = (p: number) => {
    const path = pathRef.current;
    const marker = markerRef.current;
    if (!path || !marker || !geo.d) return;
    const len = pathLength.current || path.getTotalLength();
    const at = path.getPointAtLength(p * len);
    const ahead = path.getPointAtLength(Math.min(len, p * len + 2));
    const behind = path.getPointAtLength(Math.max(0, p * len - 2));
    const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
    const turn = markerImage && !markerImage.cutout ? 0 : angle;
    marker.style.transform = `translate(${at.x}px, ${at.y}px) translate(-50%, -50%) rotate(${turn}deg)`;
    marker.style.opacity = reduce || p < 0.005 || p > 0.995 ? "0" : "1";
    const count = thresholds.current.filter((t) => p >= t).length;
    setReached((prev) => Math.max(prev, count));
  };

  useEffect(() => {
    const path = pathRef.current;
    const area = areaRef.current;
    if (!path || !area || !geo.d) return;
    const len = path.getTotalLength();
    pathLength.current = len;
    const samples = Array.from({ length: 241 }, (_, i) => path.getPointAtLength((i / 240) * len));
    const box = area.getBoundingClientRect();
    thresholds.current = Array.from(area.querySelectorAll("[data-stop-photo]")).map((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left - box.left + r.width / 2;
      const cy = r.top - box.top + r.height / 2;
      let best = 0;
      let dist = Infinity;
      samples.forEach((s, i) => {
        const dd = (s.x - cx) ** 2 + (s.y - cy) ** 2;
        if (dd < dist) {
          dist = dd;
          best = i;
        }
      });
      return Math.max(0, best / 240 - 0.04);
    });
    place(progress.get());
  }, [geo.d]);

  useMotionValueEvent(progress, "change", place);

  const all = reduce ? items.length : reached;

  return (
    <section
      aria-label={ariaLabel || title}
      data-scene
      className={cn(
        "relative isolate z-[1] overflow-x-clip bg-secondary text-secondary-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-secondary" />}

      <div
        className={cn(
          "relative mx-auto w-[var(--container)] pb-[var(--section-space)]",
          top ? "pt-[calc(var(--section-space)+var(--wave-h)*0.6)]" : "pt-[var(--section-space)]"
        )}
      >
        <div className="relative z-20 flex max-w-[80vw] flex-col items-start max-md:max-w-full">
          {label && (
            <p className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[7deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill]">
              {label}
            </p>
          )}
          <h2 className="w-full text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-[color:var(--title-stroke-color,var(--card))] [-webkit-text-stroke:var(--title-stroke,0.067em)_color-mix(in_srgb,var(--accent)_30%,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]">
            {title}
          </h2>
          {description && (
            <MaskedLineReveal
              text={description}
              tag="p"
              delay={0.25}
              duration={1.4}
              stagger={0.15}
              from="100%"
              ease={[0.23, 1, 0.32, 1]}
              margin="0px 0px -15% 0px"
              className="mt-[calc(var(--gap)*2)] w-full max-w-[34rem] text-[length:var(--text-body-lg)] leading-[1.2]"
            />
          )}
        </div>

        <div ref={areaRef} className="relative mt-[calc(var(--section-space)*0.6)] pt-[calc(var(--section-space)*0.6)] pb-[calc(var(--section-space)*0.6)]">
          <svg aria-hidden="true" width={geo.w} height={geo.h} className="pointer-events-none absolute inset-0 overflow-visible text-accent">
            <path ref={pathRef} d={geo.d} fill="none" stroke="currentColor" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" strokeDasharray="42 42" />
          </svg>
          <div ref={markerRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[5] opacity-0">
            {markerImage?.cutout ? (
              <Media src={markerImage.imageSrc} alt="" className="w-[clamp(5rem,15vw,13rem)]" decoding="async" />
            ) : markerImage ? (
              <div className="size-[clamp(3.5rem,5vw,5rem)] overflow-hidden rounded-full shadow-[0_0_0_0.35vw_var(--title-stroke-color,var(--card))]">
                <Media src={markerImage.imageSrc} alt="" className="size-full object-cover" decoding="async" />
              </div>
            ) : (
              <svg viewBox="0 0 24 24" className="w-[clamp(4rem,9vw,8rem)] rotate-90 overflow-visible text-primary">
                <path
                  d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
                  fill="currentColor"
                  stroke="var(--title-stroke-color, var(--card))"
                  strokeWidth={1.2}
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                />
              </svg>
            )}
          </div>
          <div className="relative flex flex-col gap-[calc(var(--gap)*4)] lg:gap-[4vw]">
            {items.map((item, index) => (
              <StopCard key={index} item={item} index={index} shown={index < all} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesTrailStops;
