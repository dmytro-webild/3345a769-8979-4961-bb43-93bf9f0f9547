import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import EraTitle from "@/components/kit/EraTitle";
import FoodIconBadge, { type FoodIconKind } from "@/components/ui/FoodIconBadge";
import { useLanguage } from "@/context/LanguageContext";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cutout = { imageSrc?: string; imageAlt?: string; cutout?: boolean; foodKind?: FoodIconKind };

type StatementCutoutLayersProps = {
  label?: string;
  titleLines?: string[];
  items?: Cutout[];
  ariaLabel?: string;
  className?: string;
};

const StatementCutoutLayers = ({ items = [], ariaLabel, className }: StatementCutoutLayersProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yShift = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { t, isRtl } = useLanguage();

  const label = t.cutoutLabel;
  const fullTitle = t.cutoutTitleLines.join(" ");

  const getItemLabel = (item: Cutout) => {
    if (item.foodKind === "smash-burger") return isRtl ? "شرائح لحم طازجة" : "Fresh Smashed Patties";
    if (item.foodKind === "birria-taco") return isRtl ? "بيريا تاكو وكسدية" : "Birria Tacos & Quesadillas";
    if (item.foodKind === "crispy-chicken") return isRtl ? "دجاج مقرمش وراب" : "Crispy Chicken Tenders & Wrap";
    if (item.foodKind === "pasta-kabsa") return isRtl ? "باستا كريمية وكبسة" : "Creamy Pastas & Kabsa Bowls";
    return item.imageAlt || "";
  };

  return (
    <section
      ref={ref}
      aria-label={ariaLabel || fullTitle || "Statement"}
      className={cn("relative isolate z-10 overflow-hidden bg-background py-[var(--section-space)] text-foreground border-t border-border/20", className)}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <svg aria-hidden="true" viewBox="0 0 40 40" className="h-8 w-8 text-accent">
          <line x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" />
          <line x1="4" y1="20" x2="36" y2="20" stroke="currentColor" strokeWidth="1" />
          <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>

        {label && (
          <p className="mt-4 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
            {label}
          </p>
        )}

        <div className="mt-4 w-full">
          <EraTitle text={fullTitle} script="attitude" className="uppercase text-foreground" scriptClassName="text-accent" />
        </div>

        {items.length > 0 && (
          <motion.div style={reduce ? undefined : { y: yShift }} className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {items.map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-3 kit-card p-4 border border-border/40 bg-card shadow-sm w-36 md:w-44">
                {item.foodKind ? (
                  <FoodIconBadge kind={item.foodKind} size="lg" />
                ) : (
                  <div className="size-16 rounded-full overflow-hidden border border-border/30">
                    <img src={item.imageSrc || ""} alt={item.imageAlt || ""} className="size-full object-cover" />
                  </div>
                )}
                {getItemLabel(item) && (
                  <span className="text-[0.75rem] font-bold uppercase tracking-wider text-muted-foreground text-center">
                    {getItemLabel(item)}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        )}

        <div className="mt-12 h-12 w-px">
          <DrawOnScroll d="" viewBox="0 0 1 48" strokeWidth={1} className="h-12 text-accent opacity-50" />
        </div>
      </div>
    </section>
  );
};

export default StatementCutoutLayers;
