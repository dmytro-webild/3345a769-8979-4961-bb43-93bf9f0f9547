import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useWaveClock, wavePath } from "@/components/animation/WaveEdge";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementWavePhotoProps = {
  imageSrc: string;
  imageAlt?: string;
  label?: string;
  edges?: "both" | "top" | "bottom" | "none";
  bottomColor?: string;
  ariaLabel?: string;
  className?: string;
};

const StatementWavePhoto = ({ imageSrc, imageAlt = "", label, edges = "both", bottomColor, ariaLabel, className }: StatementWavePhotoProps) => {
  const ref = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const clipId = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const size = useRef({ w: 0, h: 0, wave: 0 });
  const [ready, setReady] = useState(false);
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const stretch = useSpring(useTransform(scrollYProgress, [0.1, 0.9], [1, 1.5]), { stiffness: 120, damping: 30 });
  const values = useWaveClock();

  const d = useTransform(() => {
    const { w, h, wave } = size.current;
    if (!w || !h) return "M0,0 H0 V0 Z";
    const v = values.get();
    const depth = reduce ? 1 : stretch.get();
    const parts = [`M-2,-10 H${w + 2} V${h + 10} H-2 Z`];
    if (top) parts.push(wavePath(v, "bottom", w, wave, depth, -10));
    if (bottom) parts.push(wavePath(v, "top", w, wave, depth, h - wave + 10));
    return parts.join(" ");
  });

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const wave = Math.min(300, Math.max(80, window.innerWidth * 0.16));
      size.current = { w: box.clientWidth, h: box.clientHeight, wave };
      setReady(true);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label={ariaLabel || imageAlt || "Photo"}
      style={bottomColor ? { background: bottomColor } : undefined}
      className={cn("relative isolate h-[110vh] max-md:h-[85vh] [--wave-h:clamp(5rem,16vw,18.75rem)]", className)}
    >
      <div ref={boxRef} className={cn("pointer-events-none absolute inset-x-0 bottom-0 z-10", top ? "-top-[var(--wave-h)]" : "top-0")}>
        <svg width="100%" height="100%" className="absolute inset-0 block" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <motion.path d={d} clipRule="evenodd" />
            </clipPath>
          </defs>
        </svg>
        <div style={{ clipPath: `url(#${clipId})` }} className={cn("absolute inset-0 overflow-hidden transition-opacity duration-300", !ready && "opacity-0")}>
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            aria-hidden={!imageAlt}
            loading="lazy"
            decoding="async"
            style={reduce ? { scale: 1.06 } : { y, scale: 1.06 }}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>

      {label && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 mx-auto flex w-[var(--container)] -translate-y-1/2 justify-center">
          <p className="pointer-events-auto max-w-full -rotate-[7deg] text-center font-[family-name:var(--font-display,var(--font-heading))] text-[length:calc(var(--text-h3)*1.6)] leading-[0.85] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill] [overflow-wrap:anywhere]">
            {label}
          </p>
        </div>
      )}
    </section>
  );
};

export default StatementWavePhoto;
