import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import { MotionMedia } from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";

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

const StatementWavePhoto = ({ imageSrc, imageAlt = "Fiesta Spot Brand Identity", ariaLabel, className }: StatementWavePhotoProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const { t } = useLanguage();
  const label = t.waveLabel;

  return (
    <section
      ref={ref}
      aria-label={ariaLabel || imageAlt || "Brand Photo Band"}
      className={cn("relative isolate z-10 overflow-hidden bg-deep py-[clamp(4rem,8vw,7rem)] text-deep-foreground border-t border-b border-border/20", className)}
    >
      <div className="relative mx-auto w-[var(--container)] overflow-hidden border border-border/30 shadow-2xl h-[450px] md:h-[550px] flex items-center justify-center">
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          style={reduce ? undefined : { scale }}
          className="absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
        {label && (
          <div className="relative z-10 text-center px-6 max-w-3xl">
            <EraTitle text={label} script="passion" className="uppercase text-white" scriptClassName="text-accent" />
          </div>
        )}
      </div>
    </section>
  );
};

export default StatementWavePhoto;
