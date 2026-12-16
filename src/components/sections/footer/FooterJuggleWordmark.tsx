import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import FiestaSpotLogo from "@/components/ui/FiestaSpotLogo";
import type { FoodIconKind } from "@/components/ui/FoodIconBadge";
import { useLanguage } from "@/context/LanguageContext";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = {
  imageSrc?: string;
  imageAlt?: string;
  cutout?: boolean;
  foodKind?: FoodIconKind;
  useMascot?: boolean;
  useLogo?: boolean;
};

type FooterJuggleWordmarkProps = {
  brand?: string;
  links?: { text: string; href: string }[];
  copyright?: string;
  tagline?: string;
  items?: Item[];
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const FooterJuggleWordmark = ({
  brand = "Fiesta Spot",
  ariaLabel,
  className,
}: FooterJuggleWordmarkProps) => {
  const reduce = useReducedMotion();
  const { t, isRtl } = useLanguage();
  const phone = "+966 55 197 3351";
  const tagline = t.footerTagline;
  const copyright = t.copyright;
  const links = [
    { text: t.footerNavHome, href: "#" },
    { text: t.footerNavMenu, href: "#menu" },
    { text: t.footerNavKids, href: "#kids-menu" },
    { text: t.footerNavCall, href: "tel:+966551973351" }
  ];

  const toTop = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer
      aria-label={ariaLabel ?? `${brand} footer`}
      className={cn("relative z-10 bg-deep pt-[var(--section-space)] pb-[clamp(1.5rem,3vw,2.5rem)] text-deep-foreground border-t border-border/20", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <svg aria-hidden="true" viewBox="0 0 40 40" className="h-10 w-10 text-accent">
          <line x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" />
          <line x1="4" y1="20" x2="36" y2="20" stroke="currentColor" strokeWidth="1" />
          <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>

        <div className="mt-6 flex items-center justify-center">
          <FiestaSpotLogo variant="full" size="md" />
        </div>

        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-[clamp(2rem,5vw,4rem)] overflow-hidden pb-[0.06em]"
        >
          <motion.a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.2, ease: EASE_OUT } } }}
            className="block text-balance text-[length:min(var(--text-display),11vw)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] hover:text-accent transition-colors"
          >
            <span dir="ltr" className="inline-block">{phone}</span>
          </motion.a>
        </motion.div>

        {tagline && (
          <p className="mt-4 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent opacity-90">
            {tagline}
          </p>
        )}
      </div>

      <div className="mx-auto mt-[var(--section-space)] w-[var(--container)] border-t border-deep-foreground/20 pt-[clamp(1.5rem,3vw,2.5rem)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link, linkIndex) => (
              <a key={linkIndex} href={link.href} className="btn-link">
                {link.text}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-3 lg:items-end">
            <button type="button" onClick={toTop} className="btn-link cursor-pointer text-accent">
              {isRtl ? "العودة للأعلى ↑" : "Back to Top ↑"}
            </button>
            {copyright && <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60">{copyright}</p>}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterJuggleWordmark;
