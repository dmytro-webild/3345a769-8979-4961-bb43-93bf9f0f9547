import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import PopWords from "@/components/animation/PopWords";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import { Utensils, Flame, X, Sparkles, Phone } from "lucide-react";

export interface MenuItem {
  id: string;
  category: "mains" | "pastas" | "salads" | "sides" | "kids";
  nameEn: string;
  nameAr: string;
  price: number;
  mealPrice?: number;
  calories?: number;
  descriptionEn?: string;
  badge?: string;
  imageSrc?: string;
}

const MENU_ITEMS: MenuItem[] = [
  // Mains / Burgers & Tacos
  {
    id: "m1",
    category: "mains",
    nameEn: "Mixed Taco",
    nameAr: "تاكو ميكس",
    price: 23,
    mealPrice: 30,
    calories: 474,
    descriptionEn: "Combination of savory seasoned beef & tender chicken in soft toasted tacos.",
    badge: "Popular",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-holding-delicious-burger-with-beef-1600.webp?_wi=1"
  },
  {
    id: "m2",
    category: "mains",
    nameEn: "Chicken Quesadilla",
    nameAr: "كسدية دجاج",
    price: 22,
    mealPrice: 29,
    calories: 470,
    descriptionEn: "Grilled chicken layered with melted cheese blend toasted to perfection.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fast-food-menu-two-person-cafe-1600.webp?_wi=1"
  },
  {
    id: "m3",
    category: "mains",
    nameEn: "Beef Birria Tacos",
    nameAr: "بيريا تاكو لحم",
    price: 24,
    mealPrice: 31,
    calories: 480,
    descriptionEn: "Slow-cooked juicy beef birria tacos served with rich dipping sauce.",
    badge: "Chef Special",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fresh-hamburger-black-gloves-1600.webp?_wi=1"
  },
  {
    id: "m4",
    category: "mains",
    nameEn: "Double Beef Burger",
    nameAr: "دوبل برغر لحم",
    price: 24,
    mealPrice: 31,
    calories: 543,
    descriptionEn: "Double fresh smashed beef patties pressed on griddle with melted cheese.",
    badge: "Best Seller",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/still-life-delicious-american-hamburger-1600.webp"
  },
  {
    id: "m5",
    category: "mains",
    nameEn: "Beef Burger",
    nameAr: "برغر لحم",
    price: 17,
    mealPrice: 24,
    calories: 410,
    descriptionEn: "Smashed beef patty, melted cheese, pickles & Fiesta sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-tasty-double-burger-with-1600.webp?_wi=1"
  },
  {
    id: "m6",
    category: "mains",
    nameEn: "Double Crunchy Chicken Burger",
    nameAr: "برغر دجاج المقرمش",
    price: 21,
    mealPrice: 28,
    calories: 812,
    descriptionEn: "Double stack of crunchy golden chicken fillets with special mayo sauce.",
    badge: "Extra Crispy",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-burger-served-with-fries-basket-1600.webp?_wi=1"
  },
  {
    id: "m7",
    category: "mains",
    nameEn: "Crunchy Chicken Burger",
    nameAr: "برغر دجاج",
    price: 16,
    mealPrice: 23,
    calories: 575,
    descriptionEn: "Crispy chicken breast with fresh lettuce, pickles & sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/closeup-shot-tasty-looking-burger-isolated-1600.webp"
  },
  {
    id: "m8",
    category: "mains",
    nameEn: "Crispy Chicken Wrap",
    nameAr: "دجاج راب مقرمش",
    price: 17,
    mealPrice: 24,
    calories: 455,
    descriptionEn: "Crispy chicken tenders wrapped in warm tortilla with fresh sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-enjoying-some-takeaway-burger-1600.webp?_wi=1"
  },
  {
    id: "m9",
    category: "mains",
    nameEn: "Jumbo Chicken Fajita",
    nameAr: "جامبو دجاج فاهيتا",
    price: 19,
    mealPrice: 26,
    calories: 545,
    descriptionEn: "Jumbo fajita grilled chicken with peppers and house spices.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/burger-menu-two-pax-with-soft-1600.webp"
  },

  // Pastas & Kabsa
  {
    id: "p1",
    category: "pastas",
    nameEn: "Chicken Pasta",
    nameAr: "باستا دجاج",
    price: 28,
    calories: 742,
    descriptionEn: "Creamy garlic white pasta topped with seasoned grilled chicken.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp?_wi=1"
  },
  {
    id: "p2",
    category: "pastas",
    nameEn: "Vegetable Pasta",
    nameAr: "باستا خضار",
    price: 24,
    calories: 675,
    descriptionEn: "Penne pasta with fresh sauteed garden vegetables in creamy tomato sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp?_wi=1"
  },
  {
    id: "p3",
    category: "pastas",
    nameEn: "Seafood Pasta",
    nameAr: "باستا سالمون و ربيان",
    price: 38,
    calories: 755,
    descriptionEn: "Rich seafood pasta tossed with grilled salmon and tender shrimp.",
    badge: "Premium",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp?_wi=2"
  },
  {
    id: "p4",
    category: "pastas",
    nameEn: "Bolognese Pasta",
    nameAr: "باستا لحم بولونيز",
    price: 32,
    calories: 785,
    descriptionEn: "Classic Italian beef bolognese sauce served over al dente pasta.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp?_wi=2"
  },
  {
    id: "p5",
    category: "pastas",
    nameEn: "Combo Kabsa",
    nameAr: "كبسة دجاج ربيان",
    price: 36,
    calories: 896,
    descriptionEn: "Signature kabsa rice bowl loaded with grilled chicken and succulent shrimp.",
    badge: "House Favorite",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp?_wi=3"
  },
  {
    id: "p6",
    category: "pastas",
    nameEn: "Chicken Kabsa",
    nameAr: "كبسة دجاج",
    price: 28,
    calories: 813,
    descriptionEn: "Spiced aromatically seasoned kabsa rice topped with tender roasted chicken.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp?_wi=3"
  },
  {
    id: "p7",
    category: "pastas",
    nameEn: "Shrimp Kabsa",
    nameAr: "كبسة ربيان",
    price: 34,
    calories: 784,
    descriptionEn: "Flavorful kabsa rice served with grilled spiced shrimp.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp?_wi=4"
  },

  // Salads
  {
    id: "s1",
    category: "salads",
    nameEn: "Salmon Salad",
    nameAr: "سالمون",
    price: 34,
    calories: 390,
    descriptionEn: "Fresh greens with grilled salmon slice, avocado and citrus vinaigrette.",
    badge: "Healthy Choice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp?_wi=1"
  },
  {
    id: "s2",
    category: "salads",
    nameEn: "Chicken Salad",
    nameAr: "دجاج",
    price: 28,
    calories: 398,
    descriptionEn: "Crisp salad greens topped with sliced grilled chicken breast.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp?_wi=2"
  },
  {
    id: "s3",
    category: "salads",
    nameEn: "Fiesta Salad",
    nameAr: "فيستا",
    price: 18,
    calories: 285,
    descriptionEn: "Signature Fiesta mix salad with corn, beans, bell peppers & house dressing.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp?_wi=3"
  },

  // Sides & Sauces
  {
    id: "sd1",
    category: "sides",
    nameEn: "Mexican Fries",
    nameAr: "مكسيكان فرايز",
    price: 15,
    mealPrice: 24,
    calories: 645,
    descriptionEn: "Seasoned crinkle cut fries (+Chicken & melted cheese option for 24 SR / 745 cal).",
    badge: "Must Try",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp?_wi=4"
  },
  {
    id: "sd2",
    category: "sides",
    nameEn: "Chicken Tenders Side",
    nameAr: "اصابع دجاج",
    price: 13,
    calories: 325,
    descriptionEn: "3 pieces of crispy chicken tenders served with dipping sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=1"
  },
  {
    id: "sd3",
    category: "sides",
    nameEn: "Meat Taco Side",
    nameAr: "تاكو لحم",
    price: 13,
    calories: 240,
    descriptionEn: "Single seasoned beef taco in crisp corn shell.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fresh-hamburger-black-gloves-1600.webp?_wi=2"
  },
  {
    id: "sd4",
    category: "sides",
    nameEn: "Chicken Taco Side",
    nameAr: "تاكو دجاج",
    price: 12,
    calories: 235,
    descriptionEn: "Single grilled chicken taco.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fast-food-menu-two-person-cafe-1600.webp?_wi=2"
  },
  {
    id: "sd5",
    category: "sides",
    nameEn: "House Signature Sauces",
    nameAr: "الصوصات",
    price: 2,
    descriptionEn: "Fiesta Sauce (2 SR) • Feta Sauce (2 SR) • Hot Sauce (2 SR)",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=2"
  },

  // Kids Menu
  {
    id: "k1",
    category: "kids",
    nameEn: "Chicken Tenders Kids Meal",
    nameAr: "اصابع دجاج - أطفال",
    price: 19,
    descriptionEn: "Crispy chicken tenders + French Fries + 100% Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=3"
  },
  {
    id: "k2",
    category: "kids",
    nameEn: "Crispy Chicken Wrap Kids Meal",
    nameAr: "دجاج راب مقرمش - أطفال",
    price: 19,
    descriptionEn: "Child-sized crispy chicken wrap + French Fries + Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-enjoying-some-takeaway-burger-1600.webp?_wi=2"
  },
  {
    id: "k3",
    category: "kids",
    nameEn: "Beef Burger Kids Meal",
    nameAr: "برغر لحم - أطفال",
    price: 19,
    descriptionEn: "Juicy beef burger + French Fries + 100% Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-tasty-double-burger-with-1600.webp?_wi=2"
  },
  {
    id: "k4",
    category: "kids",
    nameEn: "Crunchy Chicken Burger Kids Meal",
    nameAr: "برغر دجاج - أطفال",
    price: 19,
    descriptionEn: "Crispy chicken burger + French Fries + 100% Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-burger-served-with-fries-basket-1600.webp?_wi=2"
  },
  {
    id: "k5",
    category: "kids",
    nameEn: "Cheesey Creamy Pasta Kids",
    nameAr: "باستا بصوص الجبن - أطفال",
    price: 15,
    descriptionEn: "Creamy cheese pasta (Add Chicken +4 SR).",
    badge: "+Chicken Option",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp?_wi=5"
  },
  {
    id: "k6",
    category: "kids",
    nameEn: "Pasta Mix Kids",
    nameAr: "باستا مكس - أطفال",
    price: 15,
    descriptionEn: "Mixed sauce pasta bowl (Add Chicken +4 SR).",
    badge: "+Chicken Option",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp?_wi=4"
  }
];

const CATEGORIES = [
  { id: "all", labelEn: "All Items", labelAr: "الكل" },
  { id: "mains", labelEn: "Burgers & Mains", labelAr: "البرغر والوجبات" },
  { id: "pastas", labelEn: "Pastas & Kabsa", labelAr: "الباستا والكبسة" },
  { id: "salads", labelEn: "Salads", labelAr: "السلطات" },
  { id: "sides", labelEn: "Sides & Sauces", labelAr: "أطباق جانبية" },
  { id: "kids", labelEn: "Kids Menu", labelAr: "أطباق الأطفال" }
] as const;

const TILTS = [-4, 3, -2, 5, -5, 2];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showSheetsModal, setShowSheetsModal] = useState<boolean>(false);
  const reduce = useReducedMotion();

  const filteredItems = activeCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative isolate bg-background px-[var(--gutter)] py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-full max-w-[var(--container)]">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-x-[calc(var(--gap)*3)] gap-y-[var(--gap)]">
          <div className="min-w-0 max-w-[60rem] flex-1">
            <PopWords
              text="SMASH, EAT & REPEAT"
              tag="p"
              className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[7deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
            />
            <PopWords
              text="Our Menu"
              tag="h2"
              size="var(--text-h1)"
              className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-primary [-webkit-text-stroke:var(--title-stroke,0em)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill] [overflow-wrap:break-word]"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowSheetsModal(true)}
            className="btn-link cursor-pointer text-[length:var(--text-body-lg)] uppercase"
          >
            <Utensils className="size-5 text-primary inline mr-1" />
            <span>Scanned Menu Cards (قائمة الطعام المصورة) →</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-[calc(var(--gap)*3)] flex flex-wrap items-center gap-[calc(var(--gap)*1.2)]">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={isActive ? "btn-primary cursor-pointer" : "btn-secondary cursor-pointer"}
              >
                <span>{cat.labelEn}</span>
                <span className="ml-2 text-[0.8em] opacity-80">({cat.labelAr})</span>
              </button>
            );
          })}
        </div>

        {/* Kids Menu Banner Highlight */}
        {activeCategory === "kids" && (
          <div id="kids-menu" className="mt-[calc(var(--gap)*3)] p-[calc(var(--gap)*2.5)] rounded-[var(--radius-card)] bg-deep text-deep-foreground shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-card rounded-full text-primary font-black text-2xl shrink-0">
                👶
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[0.9] uppercase">Kids Menu (أطباق الأطفال)</h3>
                <p className="mt-1 text-[length:var(--text-body-lg)] opacity-95">All main meals include crispy fries & 100% Al Rabie Orange Juice!</p>
              </div>
            </div>
            <div className="px-5 py-2 bg-accent text-accent-foreground font-bold rounded-full text-lg uppercase shadow shrink-0">
              Starting at 15 SR
            </div>
          </div>
        )}

        {/* Menu Grid */}
        <div className="mt-[calc(var(--section-space)*0.6)] grid grid-cols-1 gap-[calc(var(--gap)*2.5)] md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const tilt = TILTS[index % TILTS.length];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={reduce ? false : { opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="h-full [container-type:inline-size]"
                >
                  <NudgeOnLeave className="h-full">
                    <article className="kit-card relative flex h-full flex-col overflow-hidden p-[6cqw]">
                      {item.imageSrc && (
                        <div className="relative -mx-[6cqw] flex aspect-[5/4] items-center justify-center">
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-1/2 h-[20cqw] -translate-y-1/2 bg-[conic-gradient(var(--primary)_25%,var(--card)_0_50%,var(--primary)_0_75%,var(--card)_0)] [background-size:20cqw_20cqw]"
                          />
                          <div style={{ rotate: `${tilt}deg` }} className="relative z-10 aspect-[4/3] w-[64%] overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_1.6cqw_var(--title-stroke-color,var(--card))]">
                            <Media
                              src={item.imageSrc}
                              alt={item.nameEn}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="size-full object-cover"
                            />
                          </div>
                          {item.badge && (
                            <p className="absolute left-[6cqw] top-[5cqw] z-20 max-w-[80%] -rotate-[6deg] truncate rounded-[0.4em] bg-accent px-[0.5em] pt-[0.3em] pb-[0.15em] font-[family-name:var(--font-display,var(--font-heading))] text-[length:min(var(--text-h3),7cqw)] leading-[0.9] uppercase text-accent-foreground shadow-[0_0_0_0.9cqw_var(--title-stroke-color,var(--card))]">
                              {item.badge}
                            </p>
                          )}
                          {item.calories && (
                            <span className="absolute right-[6cqw] bottom-[3cqw] z-20 rounded-[0.4em] bg-foreground/85 text-background backdrop-blur-md px-[0.5em] py-[0.2em] font-mono text-xs font-bold flex items-center gap-1">
                              <Flame className="size-3 text-accent fill-accent" />
                              {item.calories} cal
                            </span>
                          )}
                        </div>
                      )}

                      <div className="mt-[4cqw] flex items-start justify-between gap-[3cqw]">
                        <div>
                          <h3 className="min-w-0 font-[family-name:var(--font-heading)] text-[length:min(calc(var(--text-h3)*1.15),8.5cqw)] font-[var(--heading-weight)] leading-[0.95] tracking-[var(--heading-tracking)] uppercase text-primary">
                            {item.nameEn}
                          </h3>
                          <span className="text-sm font-bold text-primary block mt-0.5">{item.nameAr}</span>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-[family-name:var(--font-heading)] text-[length:min(calc(var(--text-h3)*1.15),8.5cqw)] leading-[0.95] uppercase text-card-foreground">
                            {item.price} SR
                          </p>
                          {item.mealPrice && (
                            <div className="text-xs font-bold text-accent-foreground bg-accent/30 px-2 py-0.5 rounded mt-1">
                              Meal: {item.mealPrice} SR
                            </div>
                          )}
                        </div>
                      </div>

                      {item.descriptionEn && (
                        <p className="mt-[3cqw] text-[length:var(--text-body)] leading-[1.3] text-muted-foreground">
                          {item.descriptionEn}
                        </p>
                      )}

                      <div className="mt-auto pt-[4cqw] flex items-center justify-between text-xs text-muted-foreground border-t border-border/40">
                        <span className="flex items-center gap-1 font-semibold text-primary uppercase">
                          <Sparkles className="size-3.5" /> Fresh Smashed
                        </span>
                        <a
                          href="tel:+966551973351"
                          className="btn-link text-sm font-bold uppercase text-foreground hover:text-primary transition-colors"
                        >
                          Order →
                        </a>
                      </div>
                    </article>
                  </NudgeOnLeave>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Order Callout Banner */}
        <div className="mt-[calc(var(--section-space)*0.8)] p-[calc(var(--gap)*3)] rounded-[var(--radius-card)] bg-deep text-deep-foreground text-center flex flex-col items-center justify-center shadow-xl relative overflow-hidden">
          <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase mb-3 text-balance">
            Ready to Order Fiesta Spot?
          </h3>
          <p className="text-[length:var(--text-body-lg)] mb-8 opacity-95 max-w-xl text-balance">
            Call us directly at <span className="underline font-bold">+966 55 197 3351</span> for fast takeaway or delivery.
          </p>
          <a
            href="tel:+966551973351"
            className="btn-primary text-[length:var(--text-body-lg)]"
          >
            <Phone className="size-5" />
            <span>Call +966 55 197 3351</span>
          </a>
        </div>
      </div>

      {/* Scanned Menu Sheets Lightbox Modal */}
      <AnimatePresence>
        {showSheetsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-primary/40 backdrop-blur-md p-4 md:p-8 flex flex-col items-center justify-center overflow-y-auto"
          >
            <div className="relative w-full max-w-5xl kit-card rounded-[var(--radius-card)] p-6 md:p-8 text-foreground max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setShowSheetsModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="size-6" />
              </button>

              <div className="mb-6">
                <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase text-primary">
                  Fiesta Spot Scanned Menu Cards
                </h3>
                <p className="text-sm text-muted-foreground">Original menu pictures provided by Fiesta Spot</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-border rounded-xl p-3 bg-muted/30">
                  <h4 className="font-bold mb-3 font-[family-name:var(--font-heading)] uppercase text-lg text-primary">
                    Main Menu Sheet (قائمة الطعام الرئيسية)
                  </h4>
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018080-6qwbzeo5.jpg"
                    alt="Fiesta Spot Main Menu"
                    className="w-full h-auto rounded-lg shadow-sm object-contain"
                  />
                </div>

                <div className="border border-border rounded-xl p-3 bg-muted/30">
                  <h4 className="font-bold mb-3 font-[family-name:var(--font-heading)] uppercase text-lg text-primary">
                    Kids Menu Sheet (قائمة الأطفال)
                  </h4>
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg"
                    alt="Fiesta Spot Kids Menu"
                    className="w-full h-auto rounded-lg shadow-sm object-contain"
                  />
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowSheetsModal(false)}
                  className="btn-primary cursor-pointer"
                >
                  Close Menu Preview
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
