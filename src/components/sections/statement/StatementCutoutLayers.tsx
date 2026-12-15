import { useRef, type CSSProperties, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";
import FoodIconBadge, { type FoodIconKind } from "@/components/ui/FoodIconBadge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cutout = { imageSrc?: string; imageAlt?: string; cutout?: boolean; foodKind?: FoodIconKind };

type StatementCutoutLayersProps = {
  label?: string;
  titleLines: string[];
  items?: Cutout[];
  ariaLabel?: string;
  className?: string;
};

const SLOTS = [
  { place: "left-[5vw] top-[5vw] w-[24vw] max-md:left-0 max-md:top-0 max-md:w-[30vw] z-40", factor: -0.06 },
  { place: "right-[5vw] top-[18vw] w-[18vw] max-md:right-0 max-md:top-[22%] max-md:w-[26vw] z-10", factor: -0.07 },
  { place: "left-[4vw] top-[37vw] w-[23vw] max-md:left-0 max-md:top-[55%] max-md:w-[28vw] z-20", factor: -0.05 },
  { place: "right-[6vw] bottom-[-4vw] w-[20vw] max-md:right-0 max-md:bottom-0 max-md:w-[26vw] z-30", factor: -0.09 },
];

const Layer = ({ item, index, progress, sectionRef }: { item: Cutout; index: number; progress: MotionValue<number>; sectionRef: RefObject<HTMLElement | null> }) => {
  const reduce = useReducedMotion();
  const slot = SLOTS[index];
  const y = useTransform(progress, (p) => p * slot.factor * ((sectionRef.current?.offsetHeight ?? 0) + window.innerHeight));
  return (
    <motion.div style={reduce ? undefined : { y }} className={cn("pointer-events-none absolute aspect-square", slot.place, !item.cutout && "z-[5]")}>
      {item.foodKind ? (
        <div className="size-full flex flex-col items-center justify-center filter drop-shadow-md">
          <FoodIconBadge kind={item.foodKind} size="full" label={item.imageAlt} />
        </div>
      ) : !item.cutout ? (
        <div className="size-full overflow-hidden rounded-full shadow-[0_0_0_0.5vw_var(--title-stroke-color,var(--card))]">
          <Media src={item.imageSrc || ""} alt={item.imageAlt || ""} aria-hidden={!item.imageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
        </div>
      ) : (
        <Media src={item.imageSrc || ""} alt={item.imageAlt || ""} aria-hidden={!item.imageAlt} loading="lazy" decoding="async" className="size-full object-contain" />
      )}
    </motion.div>
  );
};

const StatementCutoutLayers = ({ label, titleLines, items = [], ariaLabel, className }: StatementCutoutLayersProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const longest = Math.max(6, ...titleLines.flatMap((line) => line.split(/\s+/).map((word) => word.length)));

  return (
    <section
      ref={ref}
      aria-label={ariaLabel || titleLines.join(" ")}
      className={cn("relative isolate overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <p className="relative z-50 mb-[0.5em] w-fit max-w-full -rotate-[7deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-primary [-webkit-text-stroke:calc(var(--title-stroke,0em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]">
            {label}
          </p>
        )}
        <div className="relative w-full md:min-h-[54vw]">
          <div style={{ "--fit": `${(100 / (longest * 0.56)).toFixed(2)}cqw` } as CSSProperties} className="relative z-[15] mx-auto w-full max-w-[60vw] [container-type:inline-size] max-md:max-w-full">
            <MaskedLineReveal
              text={titleLines.join(" ")}
              tag="h2"
              duration={1.4}
              stagger={0.15}
              from="100%"
              ease={[0.23, 1, 0.32, 1]}
              margin=""
              className="w-full font-[family-name:var(--font-heading)] text-[length:min(var(--text-h1),var(--fit))] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [&>div]:-mt-[0.3em] [&>div]:pt-[0.3em] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
            />
          </div>
          {items.slice(0, 4).map((item, index) => (
            <Layer key={index} item={item} index={index} progress={scrollYProgress} sectionRef={ref} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatementCutoutLayers;
