import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";
import EraTitle from "@/components/kit/EraTitle";
import { useLanguage } from "@/context/LanguageContext";
import { Phone, Star, Sparkles, Utensils, Flame, ChevronRight, CheckCircle2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PhotoItem = {
  imageSrc: string;
  imageAlt?: string;
  nameEn?: string;
  nameAr?: string;
  tagEn?: string;
  tagAr?: string;
  price?: string;
};

type HeroPopTrioProps = {
  label?: string;
  title?: string;
  description?: string;
  cta?: { text: string; href: string };
  items?: PhotoItem[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_DISHES: PhotoItem[] = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=3",
    imageAlt: "Fiesta Spot smashed cheeseburger",
    nameEn: "Fiesta Spot Smashed Cheeseburger",
    nameAr: "برغر لحم فيستا سبوت المكبوس",
    tagEn: "100% Fresh Beef • Melted Cheddar",
    tagAr: "لحم مكبوس طازج 100% • جبنة شيدر غنية",
    price: "24 SR"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018080-6qwbzeo5.jpg",
    imageAlt: "Fiesta Birria Tacos",
    nameEn: "Fiesta Birria Tacos",
    nameAr: "بيريا تاكو لحم فيستا",
    tagEn: "Slow Cooked Beef • Dipping Broth",
    tagAr: "لحم مطهو بعناية • مرق بيريا مركز",
    price: "24 SR"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=3",
    imageAlt: "Crispy chicken tenders and Mexican fries",
    nameEn: "Crispy Chicken Tenders & Mexican Fries",
    nameAr: "ستربس دجاج مقرمش ومكسيكان فرايز",
    tagEn: "Golden Crispy • Signature Dip",
    tagAr: "قرمشة ذهبية • صوص فيستا الخاص",
    price: "15 SR"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg",
    imageAlt: "Creamy Pasta & Kabsa Bowl",
    nameEn: "Chicken Pasta & Combo Kabsa",
    nameAr: "باستا كريمية وكبسة دجاج",
    tagEn: "Rich Sauce • Savory Herbs",
    tagAr: "صلصة كريمة غنية • أرز كبسة فاخر",
    price: "28 SR"
  }
];

const HeroPopTrio = ({
  cta,
  items = [],
  ariaLabel,
  className,
}: HeroPopTrioProps) => {
  const reduce = useReducedMotion();
  const { t, isRtl } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Combine passed items with detailed defaults
  const heroDishes: PhotoItem[] = (items.length > 0 ? items : DEFAULT_DISHES).map((item, idx) => ({
    ...DEFAULT_DISHES[idx % DEFAULT_DISHES.length],
    ...item
  }));

  const activeDish = heroDishes[activeIndex] || heroDishes[0];

  // Auto rotate dishes every 5 seconds unless hovered
  useEffect(() => {
    if (isHovered || reduce) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroDishes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, reduce, heroDishes.length]);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], ["0%", "18%"]);
  const textY = useTransform(scrollY, [0, 500], ["0px", "60px"]);
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0.4]);

  const labelText = t.heroLabel || "SMASH, EAT & REPEAT";
  const titleText = t.heroTitle || "FIESTA SPOT";
  const scriptText = t.heroScript || "Gourmet Dining";
  const descText = t.heroDesc || "Smashed double patties, crunchy chicken, birria tacos, creamy pastas, kabsa bowls and fresh salads. Call +966 55 197 3351 to order!";
  const ctaText = t.heroCta || "Call +966 55 197 3351";
  const marqueeItems = t.heroMarquee || [
    "100% FRESH SMASHED BEEF",
    "BIRRIA TACOS & DIPPING BROTH",
    "CRISPY CHICKEN TENDERS",
    "CREAMY PASTAS & KABSA",
    "CALL +966 55 197 3351"
  ];

  return (
    <section
      aria-label={ariaLabel || "Hero Section"}
      dir={isRtl ? "rtl" : "ltr"}
      className={cn(
        "relative min-h-[90vh] lg:min-h-screen w-full overflow-hidden bg-background text-foreground flex flex-col justify-between pt-24 lg:pt-28 pb-0 border-b border-border/20",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Dish Slideshow with Overlay */}
      <motion.div style={{ y: reduce ? 0 : bgY }} className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            className="absolute inset-0"
          >
            <MotionMedia
              src={activeDish.imageSrc}
              alt={activeDish.imageAlt || titleText}
              loading="eager"
              fetchPriority="high"
              className="size-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Theme-aligned Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent dir-rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
      </motion.div>

      {/* Main Container */}
      <motion.div
        style={{ y: reduce ? 0 : textY, opacity: reduce ? 1 : opacityFade }}
        className="relative z-10 mx-auto w-[var(--container)] px-[var(--gutter)] my-auto py-[var(--section-space)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Calls to Action */}
          <div className={cn("lg:col-span-7 flex flex-col", isRtl ? "text-right items-start" : "text-left items-start")}>
            
            {/* Top Starburst SVG & Label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-3 mb-4"
            >
              <svg viewBox="0 0 40 40" aria-hidden="true" className="h-6 w-6 text-accent shrink-0">
                {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
                  <line key={deg} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
                ))}
              </svg>
              <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                {labelText}
              </span>
            </motion.div>

            {/* Title with EraTitle styling */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full"
            >
              <EraTitle
                text={titleText}
                script={scriptText}
                as="h1"
                align="left"
                className="uppercase text-foreground"
                scriptClassName="text-accent"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 text-muted-foreground text-[length:var(--text-body-lg)] max-w-2xl leading-relaxed"
            >
              {descText}
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs text-foreground font-semibold uppercase tracking-wider"
            >
              <div className="kit-card px-3.5 py-1.5 border border-border/40 bg-card flex items-center gap-2">
                <CheckCircle2 className="size-4 text-accent" />
                <span>{isRtl ? "لحم طازج 100% يومياً" : "100% Fresh Beef Daily"}</span>
              </div>
              <div className="kit-card px-3.5 py-1.5 border border-border/40 bg-card flex items-center gap-2">
                <Flame className="size-4 text-accent" />
                <span>{isRtl ? "صوص فيستا السري" : "Secret Fiesta Sauce"}</span>
              </div>
              <div className="kit-card px-3.5 py-1.5 border border-border/40 bg-card flex items-center gap-2">
                <Star className="size-4 text-accent fill-accent" />
                <span>{isRtl ? "أفضل تقييم 4.9★" : "Top Rated 4.9★"}</span>
              </div>
            </motion.div>

            {/* Standard Site Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <a
                href={cta?.href || "tel:+966551973351"}
                className="btn-primary text-[length:var(--text-label)] cursor-pointer"
              >
                <Phone className="size-4" />
                <span>{ctaText}</span>
              </a>

              <a
                href="#menu"
                className="btn-secondary text-[length:var(--text-label)] cursor-pointer group"
              >
                <Utensils className="size-4 text-accent" />
                <span>{isRtl ? "استكشف قائمة الطعام" : "Explore Full Menu"}</span>
                <ChevronRight className={cn("size-4 transition-transform group-hover:translate-x-1", isRtl && "rotate-180")} />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Dish Card Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full max-w-md"
            >
              <div className="kit-card relative border border-border/40 bg-card p-6 shadow-2xl text-card-foreground">
                
                {/* Floating Badge */}
                <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1 font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-widest shadow-md">
                  <Sparkles className="size-3.5" />
                  <span>{isRtl ? "طبق مميز" : "Featured Dish"}</span>
                </div>

                {/* Dish Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-border/30 mb-4 group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="size-full"
                    >
                      <MotionMedia
                        src={activeDish.imageSrc}
                        alt={activeDish.imageAlt || "Fiesta Spot Dish"}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Price Badge */}
                  <div className="absolute bottom-3 left-3 bg-background/90 text-accent px-3 py-1 text-sm font-bold font-[family-name:var(--font-heading)] border border-border/40 backdrop-blur-sm shadow-md">
                    {activeDish.price || "24 SR"}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1 bg-background/80 px-2.5 py-1 backdrop-blur-sm border border-border/30 text-accent text-xs font-bold">
                    <Star className="size-3.5 fill-accent" />
                    <span>4.9</span>
                  </div>
                </div>

                {/* Dish Meta */}
                <div className="flex flex-col gap-1">
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-none text-foreground">
                    {isRtl ? (activeDish.nameAr || activeDish.nameEn) : (activeDish.nameEn || activeDish.nameAr)}
                  </h3>
                  <p className="text-xs font-semibold text-accent uppercase tracking-wider mt-1">
                    {isRtl ? (activeDish.tagAr || activeDish.tagEn) : (activeDish.tagEn || activeDish.tagAr)}
                  </p>
                </div>

                {/* Interactive Selector Tabs */}
                <div className="mt-5 pt-4 border-t border-border/30 flex items-center justify-between gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {heroDishes.map((dish, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase transition-all duration-200 shrink-0 border cursor-pointer",
                        activeIndex === i
                          ? "btn-primary shadow-sm"
                          : "btn-secondary opacity-75 hover:opacity-100"
                      )}
                    >
                      <div className="size-6 overflow-hidden border border-border/30 shrink-0">
                        <img src={dish.imageSrc} alt="" className="size-full object-cover" />
                      </div>
                      <span className="max-w-[90px] truncate">
                        {isRtl ? (dish.nameAr || dish.nameEn) : (dish.nameEn || dish.nameAr)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Marquee Ticker */}
      <div className="relative z-10 w-full overflow-hidden border-t border-border/30 bg-card/90 py-3.5 backdrop-blur-md">
        <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-8 px-4">
              {marqueeItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold text-accent">
                  <Flame className="size-3.5 text-accent shrink-0" />
                  <span>{item}</span>
                  <span className="text-muted-foreground/40 ml-4">•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroPopTrio;
