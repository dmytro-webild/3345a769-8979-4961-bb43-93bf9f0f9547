import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import EraTitle from "@/components/kit/EraTitle";
import { MotionMedia } from "@/components/kit/Media";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Sticker = { imageSrc: string; imageAlt?: string; cutout?: boolean };

type FeaturesMascotClaimsProps = {
  label?: string;
  title?: string;
  imageSrc?: string;
  imageAlt?: string;
  cutout?: boolean;
  claimsLeft?: string[];
  claimsRight?: string[];
  badge?: string;
  stickers?: Sticker[];
  eyes?: boolean;
  eyesTop?: string;
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  useMascotComponent?: boolean;
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const FeaturesMascotClaims = ({
  imageSrc = "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=3",
  imageAlt = "Fiesta Spot Gourmet Dining",
  ariaLabel,
  className,
}: FeaturesMascotClaimsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  const label = t.featuresLabel;
  const title = t.featuresTitle;
  const badge = t.featuresBadge;
  const claimsLeft = t.claimsLeft;
  const claimsRight = t.claimsRight;

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel || title}
      className={cn("relative z-10 bg-deep pb-[var(--section-space)] pt-[var(--section-space)] text-deep-foreground border-t border-border/20", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <svg viewBox="0 0 40 40" aria-hidden="true" className="h-8 w-8 text-accent lg:h-10 lg:w-10">
            {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
              <line key={deg} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
            ))}
          </svg>
          <div className="h-12 w-px">
            <DrawOnScroll d="" viewBox="0 0 1 48" strokeWidth={1} className="h-12 text-accent opacity-50" />
          </div>
          {label && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="max-w-[18rem] text-balance text-center text-[length:var(--text-label)] font-semibold uppercase leading-[1.5] tracking-[var(--label-tracking)] text-accent"
            >
              {label}
            </motion.p>
          )}
        </div>

        <div className="mt-6 w-full text-center">
          <EraTitle text={title} script="quality" className="uppercase text-deep-foreground" scriptClassName="text-accent" />
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-3">
          {/* Claims Left */}
          <div className="flex flex-col gap-4">
            {claimsLeft.map((claim, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="kit-card p-5 border border-border/40 bg-card shadow-sm flex items-center gap-4"
              >
                <div className="p-2 rounded-full bg-primary/20 text-primary shrink-0">
                  <CheckCircle2 className="size-5" />
                </div>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[length:var(--text-body-lg)] uppercase tracking-wide text-foreground">
                  {claim}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Center Showcase Framed Image */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative mx-auto aspect-square w-full max-w-[22rem] overflow-hidden border border-accent/40 shadow-2xl"
          >
            <MotionMedia
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            {badge && (
              <div className="absolute bottom-5 inset-x-5 text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-widest shadow">
                  {badge}
                </span>
              </div>
            )}
          </motion.div>

          {/* Claims Right */}
          <div className="flex flex-col gap-4">
            {claimsRight.map((claim, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="kit-card p-5 border border-border/40 bg-card shadow-sm flex items-center gap-4"
              >
                <div className="p-2 rounded-full bg-accent/20 text-accent shrink-0">
                  <CheckCircle2 className="size-5" />
                </div>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-[length:var(--text-body-lg)] uppercase tracking-wide text-foreground">
                  {claim}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesMascotClaims;
