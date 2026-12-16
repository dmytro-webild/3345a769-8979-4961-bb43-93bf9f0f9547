import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import FiestaSpotLogo from "@/components/ui/FiestaSpotLogo";
import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };

type NavbarPillMenuProps = {
  brand?: string;
  brandHref?: string;
  brandLogo?: string;
  navItems?: NavItem[];
  cta?: { text: string; href: string };
  menuLabel?: string;
  closeLabel?: string;
  note?: string;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const NavbarPillMenu = ({
  brand = "Fiesta Spot",
  brandHref = "#",
  navItems = [],
  cta = { text: "+966 55 197 3351", href: "tel:+966551973351" },
  menuLabel = "Menu",
  closeLabel = "Close",
  note,
  className,
}: NavbarPillMenuProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const percent = useTransform(scrollYProgress, (v) => String(Math.round(v * 100)).padStart(2, "0"));
  const { language, toggleLanguage, t } = useLanguage();
  useMenuDialog(open, panelRef, () => setOpen(false));

  const localizedNavItems = [
    { name: t.navMenu, href: "#menu" },
    { name: t.navKids, href: "#kids-menu" },
    { name: t.navMascot, href: "#mascot" },
    { name: t.orderCall, href: "tel:+966551973351" }
  ];

  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={cn("pointer-events-none fixed inset-0 z-50 text-foreground", className)}
      >
        <a href={brandHref} aria-label={brand} className="pointer-events-auto absolute left-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex items-center gap-3 bg-card/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-border/40 shadow-sm">
          <FiestaSpotLogo variant="full" size="md" />
        </a>

        <div className="pointer-events-auto absolute right-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex h-[3.5rem] items-center gap-[0.5rem] sm:gap-[0.75rem]">
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex h-[2.5rem] items-center gap-1.5 px-3.5 rounded-full border border-border/60 bg-card/90 backdrop-blur-md text-foreground text-xs font-bold uppercase tracking-wider hover:bg-accent hover:text-white hover:border-accent transition-all cursor-pointer shadow-sm"
            title={language === "en" ? "التغيير إلى العربية" : "Switch to English"}
          >
            <Globe className="size-3.5 text-accent" />
            <span>{language === "en" ? "العربية" : "EN"}</span>
          </button>
          {cta && (
            <a href={cta.href} className="btn-primary flex h-[2.5rem] items-center whitespace-nowrap px-[1rem] sm:px-[1.25rem] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] shadow-sm">
              {t.navCall}
            </a>
          )}
          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeLabel : menuLabel}
              onClick={() => setOpen((v) => !v)}
              className="flex size-[2.5rem] sm:size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-border/60 bg-card/90 backdrop-blur-md text-foreground cursor-pointer hover:bg-accent hover:text-white transition-all shadow-sm"
            >
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
            </button>
          )}
        </div>

        <div className="absolute left-[calc(var(--gutter)+2.25rem)] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.75rem] lg:flex">
          <div className="relative h-[8rem] w-px bg-current/25">
            <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-accent" />
          </div>
          <motion.p aria-hidden="true" className="text-[length:var(--text-label)] tabular-nums tracking-[0.1em] font-mono text-accent">{percent}</motion.p>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuLabel}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0% round 0 0 0vw 0vw)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            transition={{ duration: 0.8, ease: [0.75, 0, 0.25, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-deep px-[var(--gutter)] pb-[var(--gutter)] pt-[clamp(1rem,3vh,1.75rem)] text-deep-foreground"
          >
            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex h-[2.5rem] items-center gap-2 px-4 rounded-full border border-accent text-accent text-xs font-bold uppercase tracking-wider hover:bg-accent hover:text-accent-foreground transition-all cursor-pointer"
              >
                <Globe className="size-4" />
                <span>{language === "en" ? "العربية (Arabic)" : "English (EN)"}</span>
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label={closeLabel} className="flex size-[2.75rem] items-center justify-center rounded-full border border-current cursor-pointer">
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,8vh,4rem)] flex flex-col items-center gap-[1rem] text-center">
              {localizedNavItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 + i * 0.06 }}
                    className="block font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[0.9] tracking-[-0.02em] hover:text-accent transition-colors"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {note && (
              <p className="mt-8 text-center text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent opacity-90">
                {t.announcement}
              </p>
            )}
            {cta && (
              <div className="mt-auto flex justify-center pt-[2rem]">
                <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary w-full max-w-sm text-center">
                  {t.heroCta}
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarPillMenu;
