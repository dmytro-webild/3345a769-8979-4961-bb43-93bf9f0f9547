import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PopWords from "@/components/animation/PopWords";
import Media from "@/components/kit/Media";
import { Utensils, Flame, ExternalLink, X, Sparkles } from "lucide-react";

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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-holding-delicious-burger-with-beef-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fast-food-menu-two-person-cafe-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fresh-hamburger-black-gloves-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-tasty-double-burger-with-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-burger-served-with-fries-basket-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-enjoying-some-takeaway-burger-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp"
  },
  {
    id: "p2",
    category: "pastas",
    nameEn: "Vegetable Pasta",
    nameAr: "باستا خضار",
    price: 24,
    calories: 675,
    descriptionEn: "Penne pasta with fresh sauteed garden vegetables in creamy tomato sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp"
  },
  {
    id: "p4",
    category: "pastas",
    nameEn: "Bolognese Pasta",
    nameAr: "باستا لحم بولونيز",
    price: 32,
    calories: 785,
    descriptionEn: "Classic Italian beef bolognese sauce served over al dente pasta.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp"
  },
  {
    id: "p6",
    category: "pastas",
    nameEn: "Chicken Kabsa",
    nameAr: "كبسة دجاج",
    price: 28,
    calories: 813,
    descriptionEn: "Spiced aromatically seasoned kabsa rice topped with tender roasted chicken.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp"
  },
  {
    id: "p7",
    category: "pastas",
    nameEn: "Shrimp Kabsa",
    nameAr: "كبسة ربيان",
    price: 34,
    calories: 784,
    descriptionEn: "Flavorful kabsa rice served with grilled spiced shrimp.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp"
  },
  {
    id: "s2",
    category: "salads",
    nameEn: "Chicken Salad",
    nameAr: "دجاج",
    price: 28,
    calories: 398,
    descriptionEn: "Crisp salad greens topped with sliced grilled chicken breast.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp"
  },
  {
    id: "s3",
    category: "salads",
    nameEn: "Fiesta Salad",
    nameAr: "فيستا",
    price: 18,
    calories: 285,
    descriptionEn: "Signature Fiesta mix salad with corn, beans, bell peppers & house dressing.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp"
  },

  // Sides & Sauces
  {
    id: "sd1",
    category: "sides",
    nameEn: "Mexican Fries",
    nameAr: "مكسيكان فرايز",
    price: 15,
    mealPrice: 24, // With Chicken
    calories: 645,
    descriptionEn: "Seasoned crinkle cut fries (+Chicken & melted cheese option for 24 SR / 745 cal).",
    badge: "Must Try",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp"
  },
  {
    id: "sd2",
    category: "sides",
    nameEn: "Chicken Tenders Side",
    nameAr: "اصابع دجاج",
    price: 13,
    calories: 325,
    descriptionEn: "3 pieces of crispy chicken tenders served with dipping sauce.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp"
  },
  {
    id: "sd3",
    category: "sides",
    nameEn: "Meat Taco Side",
    nameAr: "تاكو لحم",
    price: 13,
    calories: 240,
    descriptionEn: "Single seasoned beef taco in crisp corn shell.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fresh-hamburger-black-gloves-1600.webp"
  },
  {
    id: "sd4",
    category: "sides",
    nameEn: "Chicken Taco Side",
    nameAr: "تاكو دجاج",
    price: 12,
    calories: 235,
    descriptionEn: "Single grilled chicken taco.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fast-food-menu-two-person-cafe-1600.webp"
  },
  {
    id: "sd5",
    category: "sides",
    nameEn: "House Signature Sauces",
    nameAr: "الصوصات",
    price: 2,
    descriptionEn: "Fiesta Sauce (2 SR) • Feta Sauce (2 SR) • Hot Sauce (2 SR)",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp"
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
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp"
  },
  {
    id: "k2",
    category: "kids",
    nameEn: "Crispy Chicken Wrap Kids Meal",
    nameAr: "دجاج راب مقرمش - أطفال",
    price: 19,
    descriptionEn: "Child-sized crispy chicken wrap + French Fries + Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-enjoying-some-takeaway-burger-1600.webp"
  },
  {
    id: "k3",
    category: "kids",
    nameEn: "Beef Burger Kids Meal",
    nameAr: "برغر لحم - أطفال",
    price: 19,
    descriptionEn: "Juicy beef burger + French Fries + 100% Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-tasty-double-burger-with-1600.webp"
  },
  {
    id: "k4",
    category: "kids",
    nameEn: "Crunchy Chicken Burger Kids Meal",
    nameAr: "برغر دجاج - أطفال",
    price: 19,
    descriptionEn: "Crispy chicken burger + French Fries + 100% Orange Juice.",
    badge: "Includes Fries & Juice",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-burger-served-with-fries-basket-1600.webp"
  },
  {
    id: "k5",
    category: "kids",
    nameEn: "Cheesey Creamy Pasta Kids",
    nameAr: "باستا بصوص الجبن - أطفال",
    price: 15,
    descriptionEn: "Creamy cheese pasta (Add Chicken +4 SR).",
    badge: "+Chicken Option",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp"
  },
  {
    id: "k6",
    category: "kids",
    nameEn: "Pasta Mix Kids",
    nameAr: "باستا مكس - أطفال",
    price: 15,
    descriptionEn: "Mixed sauce pasta bowl (Add Chicken +4 SR).",
    badge: "+Chicken Option",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp"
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

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showSheetsModal, setShowSheetsModal] = useState<boolean>(false);

  const filteredItems = activeCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative isolate py-[var(--section-space)] bg-background text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <PopWords
            text="SMASH, EAT & REPEAT"
            tag="p"
            className="mb-2 font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-none uppercase text-primary -rotate-2"
          />
          <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] uppercase text-primary leading-none tracking-tight">
            Our Menu
          </h2>
          <p className="mt-3 max-w-xl text-[length:var(--text-body-lg)] text-muted-foreground">
            Made fresh to order with premium ingredients, bold spices, and our signature Fiesta sauces.
          </p>

          {/* Button to view scanned menu sheets */}
          <button
            type="button"
            onClick={() => setShowSheetsModal(true)}
            className="mt-6 inline-flex items-center gap-2 btn-secondary px-6 py-2.5 text-lg font-bold shadow-md hover:scale-105 transition-transform"
          >
            <Utensils className="size-5 text-primary" />
            <span>View Original Menu Cards (قائمة الطعام المصورة)</span>
            <ExternalLink className="size-4 opacity-70" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-lg font-[family-name:var(--font-heading)] uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card text-foreground hover:bg-muted border border-border"
                }`}
              >
                <span>{cat.labelEn}</span>
                <span className="ml-2 text-sm opacity-80 font-sans">({cat.labelAr})</span>
              </button>
            );
          })}
        </div>

        {/* Kids Menu Banner highlight if kids tab selected */}
        {activeCategory === "kids" && (
          <div id="kids-menu" className="mb-10 p-6 rounded-[var(--radius-card)] bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-card rounded-full text-primary font-black text-2xl">
                👶
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] uppercase">Kids Menu (أطباق الأطفال)</h3>
                <p className="text-sm md:text-base opacity-95">All main meals include crispy fries & 100% Al Rabie Orange Juice!</p>
              </div>
            </div>
            <div className="px-4 py-2 bg-card text-foreground font-bold rounded-full text-lg shadow">
              Starting at 15 SR
            </div>
          </div>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="card group relative flex flex-col justify-between overflow-hidden p-6 rounded-[var(--radius-card)] bg-card border border-border shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div>
                  {/* Image header if exists */}
                  {item.imageSrc && (
                    <div className="relative mb-4 h-44 w-full overflow-hidden rounded-[var(--radius)] bg-muted">
                      <Media
                        src={item.imageSrc}
                        alt={item.nameEn}
                        className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold uppercase rounded-full shadow-md">
                          {item.badge}
                        </span>
                      )}
                      {item.calories && (
                        <span className="absolute bottom-3 right-3 bg-foreground/80 text-background backdrop-blur-md px-2.5 py-0.5 text-xs font-mono font-bold rounded-md flex items-center gap-1">
                          <Flame className="size-3 text-accent fill-accent" />
                          {item.calories} cal
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-xl md:text-2xl font-[family-name:var(--font-heading)] uppercase text-foreground leading-tight">
                        {item.nameEn}
                      </h3>
                      <span className="text-sm font-bold text-primary block">{item.nameAr}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-black font-[family-name:var(--font-heading)] text-primary">
                        {item.price} <span className="text-sm font-sans font-bold">SR</span>
                      </div>
                      {item.mealPrice && (
                        <div className="text-xs font-bold text-accent-foreground bg-accent/20 px-2 py-0.5 rounded mt-0.5">
                          Meal: {item.mealPrice} SR
                        </div>
                      )}
                    </div>
                  </div>

                  {item.descriptionEn && (
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.descriptionEn}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 font-semibold text-primary">
                    <Sparkles className="size-3.5" /> Fiesta Spot Fresh
                  </span>
                  <a
                    href="tel:+966551973351"
                    className="font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1"
                  >
                    Order +966 55 197 3351
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Callout Banner */}
        <div className="mt-16 p-8 rounded-[var(--radius-card)] bg-primary text-primary-foreground text-center flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-heading)] uppercase mb-2">
              Ready to Order Fiesta Spot?
            </h3>
            <p className="text-lg md:text-xl max-w-xl mx-auto mb-6 opacity-95">
              Call us directly at <span className="underline font-black font-mono">+966 55 197 3351</span> for fast takeaway or delivery.
            </p>
            <a
              href="tel:+966551973351"
              className="inline-flex items-center gap-3 bg-secondary text-secondary-foreground font-black text-xl px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-transform uppercase"
            >
              📞 Call +966 55 197 3351
            </a>
          </div>
        </div>
      </div>

      {/* Scanned Menu Sheets Lightbox Modal */}
      <AnimatePresence>
        {showSheetsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md p-4 md:p-8 flex flex-col items-center justify-center overflow-y-auto"
          >
            <div className="relative w-full max-w-5xl bg-card rounded-[var(--radius-card)] p-4 md:p-8 text-foreground max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setShowSheetsModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Close"
              >
                <X className="size-6" />
              </button>

              <div className="text-center mb-6">
                <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] uppercase text-primary">
                  Fiesta Spot Scanned Menu Cards
                </h3>
                <p className="text-sm text-muted-foreground">Original menu pictures provided by Fiesta Spot</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-border rounded-xl p-2 bg-muted/30">
                  <h4 className="font-bold text-center mb-2 font-[family-name:var(--font-heading)] uppercase text-lg text-primary">
                    Main Menu Sheet (قائمة الطعام الرئيسية)
                  </h4>
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018080-6qwbzeo5.jpg"
                    alt="Fiesta Spot Main Menu"
                    className="w-full h-auto rounded-lg shadow-md object-contain"
                  />
                </div>

                <div className="border border-border rounded-xl p-2 bg-muted/30">
                  <h4 className="font-bold text-center mb-2 font-[family-name:var(--font-heading)] uppercase text-lg text-primary">
                    Kids Menu Sheet (قائمة الأطفال)
                  </h4>
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg"
                    alt="Fiesta Spot Kids Menu"
                    className="w-full h-auto rounded-lg shadow-md object-contain"
                  />
                </div>
              </div>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setShowSheetsModal(false)}
                  className="btn-primary px-8 py-2 text-lg font-bold"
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
