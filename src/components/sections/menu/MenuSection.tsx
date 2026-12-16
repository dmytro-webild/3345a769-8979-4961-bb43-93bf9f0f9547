import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import EraTitle from "@/components/kit/EraTitle";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import { Utensils, Flame, X, Sparkles, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface MenuItem {
  id: string;
  category: "mains" | "pastas" | "salads" | "sides" | "kids";
  nameEn: string;
  nameAr: string;
  price: number;
  mealPrice?: number;
  calories?: number;
  descriptionEn?: string;
  descriptionAr?: string;
  badge?: string;
  badgeAr?: string;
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
    descriptionAr: "مزيج لذيذ من اللحم المتبل والدجاج الطري في تاكو محمص طري.",
    badge: "Popular",
    badgeAr: "الأكثر طلباً",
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
    descriptionAr: "دجاج مشوي مع طبقات الجبن المذاب المحمص بعناية.",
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
    descriptionAr: "تاكو لحم بيريا عصاري مطهو بطيئ يقدم مع صوص التغميس الغني.",
    badge: "Chef Special",
    badgeAr: "خاص بالشيف",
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
    descriptionAr: "شريحتان من اللحم الطازج المكبوس على الصاج مع الجبن المذاب.",
    badge: "Best Seller",
    badgeAr: "الأكثر مبيعاً",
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
    descriptionAr: "شريحة لحم مكبوسة طازجة، جبن مذاب، مخلل وصوص فيستا الخاص.",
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
    descriptionAr: "طبقتان من فيليه الدجاج الذهبي المقرمش مع صوص المايونيز الخاص.",
    badge: "Extra Crispy",
    badgeAr: "مقرمش مضاعف",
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
    descriptionAr: "صدر دجاج مقرمش مع الخس الطازج والمخلل والصوص.",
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
    descriptionAr: "سترپس دجاج مقرمشة ملفوفة في خبز التورتيلا مع الصوص الطازج.",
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
    descriptionAr: "فاهيتا دجاج جامبو مشوية مع الفلفل الرومي وبهارات البيت.",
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
    descriptionAr: "باستا كريمية بيضاء بالثوم مغطاة بالدجاج المشوي المتبل.",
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
    descriptionAr: "باستا بيني مع خضار البستان الطازجة في صوص الطماطم الكريمي.",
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
    descriptionAr: "باستا مأكولات بحرية غنية مع السلمون المشوي والربيان الطري.",
    badge: "Premium",
    badgeAr: "فاخر",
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
    descriptionAr: "صوص بولونيز اللحم الإيطالي الكلاسيكي على باستا طازجة.",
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
    descriptionAr: "أرز كبسة فاخر مغطى بالدجاج المشوي والربيان الشهي.",
    badge: "House Favorite",
    badgeAr: "مفضل المكان",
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
    descriptionAr: "أرز كبسة متبل بالبهارات العطرية مغطى بالدجاج المحمر الطري.",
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
    descriptionAr: "أرز كبسة شهي يقدم مع الربيان المشوي المتبل.",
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
    descriptionAr: "خضراوات طازجة مع شريحة سلمون مشوي، أفوكادو وخل الليمون.",
    badge: "Healthy Choice",
    badgeAr: "خيار صحي",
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
    descriptionAr: "سلطة الخضار الطازجة مغطاة بشرائح صدر الدجاج المشوي.",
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
    descriptionAr: "سلطة فيستا الخاصة مع الذرة والفاصوليا والفلفل وتتبيلة البيت.",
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
    descriptionAr: "بطاطس مقلية متبلة (خيار إضافة دجاج وجبن مذاب بـ 24 ر.س / 745 سعرة).",
    badge: "Must Try",
    badgeAr: "جربها الآن",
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
    descriptionAr: "3 قطع أصابع دجاج مقرمشة تقدم مع صوص التغميس.",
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
    descriptionAr: "تاكو لحم متبل في مقرمشة التاكو.",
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
    descriptionAr: "تاكو دجاج مشوي متبل.",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fast-food-menu-two-person-cafe-1600.webp?_wi=2"
  },
  {
    id: "sd5",
    category: "sides",
    nameEn: "House Signature Sauces",
    nameAr: "الصوصات",
    price: 2,
    descriptionEn: "Fiesta Sauce (2 SR) • Feta Sauce (2 SR) • Hot Sauce (2 SR)",
    descriptionAr: "صوص فيستا (2 ر.س) • صوص فيتا (2 ر.س) • صوص حار (2 ر.س)",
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
    descriptionAr: "أصابع دجاج مقرمشة + بطاطس مقلية + عصير برتقال 100%.",
    badge: "Includes Fries & Juice",
    badgeAr: "يشمل البطاطس والعصير",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=3"
  },
  {
    id: "k2",
    category: "kids",
    nameEn: "Crispy Chicken Wrap Kids Meal",
    nameAr: "دجاج راب مقرمش - أطفال",
    price: 19,
    descriptionEn: "Child-sized crispy chicken wrap + French Fries + Orange Juice.",
    descriptionAr: "دجاج راب مقرمش للأطفال + بطاطس مقلية + عصير برتقال.",
    badge: "Includes Fries & Juice",
    badgeAr: "يشمل البطاطس والعصير",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-enjoying-some-takeaway-burger-1600.webp?_wi=2"
  },
  {
    id: "k3",
    category: "kids",
    nameEn: "Beef Burger Kids Meal",
    nameAr: "برغر لحم - أطفال",
    price: 19,
    descriptionEn: "Juicy beef burger + French Fries + 100% Orange Juice.",
    descriptionAr: "برغر لحم طازج + بطاطس مقلية + عصير برتقال 100%.",
    badge: "Includes Fries & Juice",
    badgeAr: "يشمل البطاطس والعصير",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-tasty-double-burger-with-1600.webp?_wi=2"
  },
  {
    id: "k4",
    category: "kids",
    nameEn: "Crunchy Chicken Burger Kids Meal",
    nameAr: "برغر دجاج - أطفال",
    price: 19,
    descriptionEn: "Crispy chicken burger + French Fries + 100% Orange Juice.",
    descriptionAr: "برغر دجاج مقرمش + بطاطس مقلية + عصير برتقال 100%.",
    badge: "Includes Fries & Juice",
    badgeAr: "يشمل البطاطس والعصير",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-burger-served-with-fries-basket-1600.webp?_wi=2"
  },
  {
    id: "k5",
    category: "kids",
    nameEn: "Cheesey Creamy Pasta Kids",
    nameAr: "باستا بصوص الجبن - أطفال",
    price: 15,
    descriptionEn: "Creamy cheese pasta (Add Chicken +4 SR).",
    descriptionAr: "باستا كريمية بصوص الجبن (إضافة دجاج +4 ر.س).",
    badge: "+Chicken Option",
    badgeAr: "خيار إضافة دجاج",
    imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp?_wi=5"
  },
  {
    id: "k6",
    category: "kids",
    nameEn: "Pasta Mix Kids",
    nameAr: "باستا مكس - أطفال",
    price: 15,
    descriptionEn: "Mixed sauce pasta bowl (Add Chicken +4 SR).",
    descriptionAr: "باستا مكس بصوص مشكل (إضافة دجاج +4 ر.س).",
    badge: "+Chicken Option",
    badgeAr: "خيار إضافة دجاج",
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

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showSheetsModal, setShowSheetsModal] = useState<boolean>(false);
  const reduce = useReducedMotion();
  const { t, isRtl } = useLanguage();

  const filteredItems = activeCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative isolate z-10 bg-background px-[var(--gutter)] py-[var(--section-space)] text-foreground border-t border-border/20">
      <div className="mx-auto w-full max-w-[var(--container)] flex flex-col items-center">
        
        {/* Header with EraTitle */}
        <div className="flex flex-col items-center text-center">
          <svg viewBox="0 0 40 40" aria-hidden="true" className="h-8 w-8 text-accent lg:h-10 lg:w-10">
            {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
              <line key={deg} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
            ))}
          </svg>
          <div className="h-12 w-px">
            <DrawOnScroll d="" viewBox="0 0 1 48" strokeWidth={1} className="h-12 text-accent opacity-50" />
          </div>
          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
            {t.tagline}
          </p>
        </div>

        <div className="mt-4 w-full">
          <EraTitle text={t.menuTitle} script="selection" className="uppercase text-foreground" scriptClassName="text-accent" />
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowSheetsModal(true)}
            className="btn-link cursor-pointer text-[length:var(--text-label)] uppercase text-accent"
          >
            <Utensils className="size-4 text-accent inline mr-1" />
            <span>{t.viewOriginalScans} →</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-[clamp(2rem,4vw,3.5rem)] flex flex-wrap justify-center items-center gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const label = isRtl ? cat.labelAr : cat.labelEn;
            const altLabel = isRtl ? cat.labelEn : cat.labelAr;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={isActive ? "btn-primary cursor-pointer" : "btn-secondary cursor-pointer"}
              >
                <span>{label}</span>
                <span className="ml-1 text-[0.8em] opacity-80">({altLabel})</span>
              </button>
            );
          })}
        </div>

        {/* Kids Menu Banner Highlight */}
        {activeCategory === "kids" && (
          <div id="kids-menu" className="mt-[clamp(2rem,4vw,3rem)] w-full p-8 border border-accent/40 bg-deep text-deep-foreground flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-accent text-accent-foreground rounded-full text-xl font-bold shrink-0">
                👶
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-tight uppercase text-foreground">
                  {isRtl ? "وجبات الأطفال" : "Kids Menu"}
                </h3>
                <p className="mt-1 text-[length:var(--text-body)] opacity-90">
                  {isRtl ? "جميع الوجبات الرئيسية تشمل بطاطس مقلية وعصير برتقال الربيع 100%!" : "All main meals include crispy fries & 100% Al Rabie Orange Juice!"}
                </p>
              </div>
            </div>
            <div className="btn-primary pointer-events-none shrink-0">
              {isRtl ? "تبدأ من 15 ر.س" : "Starting at 15 SR"}
            </div>
          </div>
        )}

        {/* Menu Grid */}
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const name = isRtl ? item.nameAr : item.nameEn;
              const altName = isRtl ? item.nameEn : item.nameAr;
              const desc = isRtl ? (item.descriptionAr || item.descriptionEn) : (item.descriptionEn || item.descriptionAr);
              const badgeText = isRtl ? (item.badgeAr || item.badge) : (item.badge || item.badgeAr);
              
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <article className="kit-card relative flex h-full flex-col overflow-hidden p-6 border border-border/40 bg-card shadow-sm hover:shadow-md transition-shadow">
                    {item.imageSrc && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-border/20 mb-5">
                        <Media
                          src={item.imageSrc}
                          alt={name}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        {badgeText && (
                          <p className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-widest shadow-sm">
                            {badgeText}
                          </p>
                        )}
                        {item.calories && (
                          <span className="absolute bottom-3 right-3 bg-foreground/80 text-background px-2.5 py-1 text-xs font-mono flex items-center gap-1 border border-border/20 backdrop-blur-sm">
                            <Flame className="size-3 text-accent fill-accent" />
                            {item.calories} {t.cal}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-none text-foreground">
                          {name}
                        </h3>
                        <span className="text-xs font-bold text-accent block mt-1">{altName}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-none uppercase text-foreground">
                          {item.price} {t.sr}
                        </p>
                        {item.mealPrice && (
                          <div className="text-[0.7rem] font-bold text-accent uppercase tracking-wider mt-1">
                            {t.mealPrice}: {item.mealPrice} {t.sr}
                          </div>
                        )}
                      </div>
                    </div>

                    {desc && (
                      <p className="mt-3 text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                        {desc}
                      </p>
                    )}

                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/20 text-xs">
                      <span className="flex items-center gap-1 font-semibold text-accent uppercase tracking-wider">
                        <Sparkles className="size-3.5" /> {isRtl ? "مكبوس طازج" : "Fresh Smashed"}
                      </span>
                      <a
                        href="tel:+966551973351"
                        className="btn-link text-xs font-semibold uppercase text-foreground"
                      >
                        {t.orderCall} →
                      </a>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Call To Order Banner */}
        <div className="mt-[clamp(3.5rem,7vw,6rem)] w-full p-10 border border-border/40 bg-card text-foreground text-center flex flex-col items-center justify-center shadow-md">
          <EraTitle text={isRtl ? "جاهز للطلب من فيستا سبوت؟" : "READY TO ORDER FIESTA SPOT?"} script="taste" className="uppercase text-foreground" scriptClassName="text-accent" />
          <p className="mt-4 text-[length:var(--text-body-lg)] max-w-xl opacity-90">
            {isRtl ? "اتصل بنا مباشرة على " : "Call us directly at "}
            <span dir="ltr" className="inline-block underline font-bold text-accent">+966 55 197 3351</span>
            {isRtl ? " للطلب أو الاستلام السريع." : " for fast takeaway or delivery."}
          </p>
          <div className="mt-8">
            <a href="tel:+966551973351" className="btn-primary text-[length:var(--text-label)]">
              <Phone className="size-4" />
              <span>{t.callUs}</span>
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
            className="fixed inset-0 z-[9999] bg-foreground/75 backdrop-blur-md p-4 md:p-8 flex flex-col items-center justify-center overflow-y-auto"
          >
            <div className="relative w-full max-w-5xl border border-border bg-card p-6 md:p-8 text-foreground max-h-[90vh] overflow-y-auto shadow-2xl">
              <button
                type="button"
                onClick={() => setShowSheetsModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full border border-border text-foreground hover:bg-muted transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="size-6" />
              </button>

              <div className="mb-6">
                <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase text-foreground">
                  {t.originalScansTitle}
                </h3>
                <p className="text-sm text-muted-foreground uppercase tracking-widest">{t.originalScansSub}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-white/10 p-3 bg-card/60">
                  <h4 className="font-bold mb-3 font-[family-name:var(--font-heading)] uppercase text-lg text-accent">
                    {isRtl ? "قائمة الطعام الرئيسية" : "Main Menu Sheet"}
                  </h4>
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018080-6qwbzeo5.jpg"
                    alt="Fiesta Spot Main Menu"
                    className="w-full h-auto object-contain"
                  />
                </div>

                <div className="border border-white/10 p-3 bg-black/40">
                  <h4 className="font-bold mb-3 font-[family-name:var(--font-heading)] uppercase text-lg text-accent">
                    {isRtl ? "قائمة الأطفال" : "Kids Menu Sheet"}
                  </h4>
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg"
                    alt="Fiesta Spot Kids Menu"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowSheetsModal(false)}
                  className="btn-primary cursor-pointer"
                >
                  {t.closeOriginalScans}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
