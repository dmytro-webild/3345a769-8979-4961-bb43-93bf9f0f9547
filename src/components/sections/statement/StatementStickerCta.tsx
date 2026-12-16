import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import { MotionMedia } from "@/components/kit/Media";
import { Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementStickerCtaProps = {
  label?: string;
  title?: string;
  description?: string;
  cta?: { text: string; href: string };
  imageSrc: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const StatementStickerCta = ({
  cta: defaultCta = { text: "Call +966 55 197 3351", href: "tel:+966551973351" },
  imageSrc,
  imageAlt = "Fiesta Spot Brand Showcase",
  ariaLabel,
  className,
}: StatementStickerCtaProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { t } = useLanguage();

  const label = t.ctaLabel;
  const title = t.ctaTitle;
  const description = t.ctaDesc;
  const cta = { text: t.ctaButton, href: defaultCta.href };

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel || title}
      className={cn("relative isolate z-10 overflow-hidden bg-deep py-[var(--section-space)] text-deep-foreground border-t border-white/10", className)}
    >
      <div className="relative mx-auto w-[var(--container)] overflow-hidden border border-white/10 shadow-2xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 bg-card/30">
        <div className="relative z-10 flex flex-col items-start min-w-0 flex-1">
          {label && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent mb-4"
            >
              {label}
            </motion.p>
          )}

          <EraTitle text={title} script="always" align="left" className="uppercase text-foreground" scriptClassName="text-accent" />

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
              className="mt-6 text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-xl"
            >
              {description}
            </motion.p>
          )}

          {cta && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
              className="mt-8 flex items-center gap-6"
            >
              <a href={cta.href} className="btn-primary text-[length:var(--text-label)]">
                <Phone className="size-4" />
                <span>{cta.text}</span>
              </a>
            </motion.div>
          )}
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden border border-white/10 shadow-2xl shrink-0">
          <MotionMedia src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default StatementStickerCta;
