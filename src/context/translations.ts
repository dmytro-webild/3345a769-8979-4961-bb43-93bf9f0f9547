export type Language = "en" | "ar";

export interface Translations {
  brandName: string;
  brandSubtitle: string;
  tagline: string;
  phoneNumber: string;
  callUs: string;
  orderCall: string;
  navMenu: string;
  navKids: string;
  navMascot: string;
  navCall: string;
  announcement: string;
  loaderText: string;
  heroLabel: string;
  heroTitle: string;
  heroScript: string;
  heroDesc: string;
  heroCta: string;
  heroMarquee: string[];
  featuresLabel: string;
  featuresTitle: string;
  featuresBadge: string;
  claimsLeft: string[];
  claimsRight: string[];
  menuTitle: string;
  menuSubtitle: string;
  allCategories: string;
  mainsCategory: string;
  pastasCategory: string;
  saladsCategory: string;
  sidesCategory: string;
  kidsCategory: string;
  mealPrice: string;
  cal: string;
  sr: string;
  viewOriginalScans: string;
  closeOriginalScans: string;
  originalScansTitle: string;
  originalScansSub: string;
  waveLabel: string;
  cutoutLabel: string;
  cutoutTitleLines: string[];
  ctaLabel: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaButton: string;
  footerNavHome: string;
  footerNavMenu: string;
  footerNavKids: string;
  footerNavCall: string;
  copyright: string;
  footerTagline: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: "Fiesta Spot",
    brandSubtitle: "Gourmet Dining",
    tagline: "SMASH, EAT & REPEAT",
    phoneNumber: "+966 55 197 3351",
    callUs: "Call +966 55 197 3351",
    orderCall: "Order & Call",
    navMenu: "Menu",
    navKids: "Kids Menu",
    navMascot: "Brand & Mascot",
    navCall: "+966 55 197 3351",
    announcement: "SMASH, EAT & REPEAT • Call +966 55 197 3351",
    loaderText: "SMASH, EAT & REPEAT",
    heroLabel: "SMASH, EAT & REPEAT",
    heroTitle: "FIESTA SPOT",
    heroScript: "Gourmet Dining",
    heroDesc: "Smashed double patties, crunchy chicken, birria tacos, creamy pastas, kabsa bowls and fresh salads. Call +966 55 197 3351 to order!",
    heroCta: "Call +966 55 197 3351",
    heroMarquee: [
      "100% FRESH SMASHED",
      "BIRRIA TACOS & QUESADILLAS",
      "CRISPY CHICKEN TENDERS",
      "CREAMY PASTAS & KABSA",
      "CALL +966 55 197 3351"
    ],
    featuresLabel: "Culinary Excellence",
    featuresTitle: "SMASH EAT & REPEAT",
    featuresBadge: "Gourmet Quality",
    claimsLeft: [
      "Fresh Smashed Patties",
      "Crispy Chicken Tenders",
      "Signature Fiesta Sauce"
    ],
    claimsRight: [
      "Birria Tacos & Quesadillas",
      "Creamy Pasta & Kabsa",
      "Kids Menu Special Meals"
    ],
    menuTitle: "OUR GOURMET MENU",
    menuSubtitle: "Handcrafted Smashed Burgers, Birria Tacos, Creamy Pastas, Kabsa Bowls & Kids Meals",
    allCategories: "All Items",
    mainsCategory: "Burgers & Mains",
    pastasCategory: "Pastas & Kabsa",
    saladsCategory: "Salads",
    sidesCategory: "Sides & Sauces",
    kidsCategory: "Kids Menu",
    mealPrice: "Meal",
    cal: "cal",
    sr: "SR",
    viewOriginalScans: "View Original Menu Scans",
    closeOriginalScans: "Close Menu Scans",
    originalScansTitle: "Original Fiesta Spot Menu Cards",
    originalScansSub: "Full scanned menu with all dishes, prices and nutritional info",
    waveLabel: "SMASH, EAT & REPEAT • CALL +966 55 197 3351",
    cutoutLabel: "No Shortcuts",
    cutoutTitleLines: [
      "Smashed fresh",
      "loaded with",
      "flavor and",
      "attitude"
    ],
    ctaLabel: "Hungry yet?",
    ctaTitle: "CALL +966 55 197 3351",
    ctaDesc: "Order fresh smashed burgers, crispy wraps, birria tacos, creamy pasta, kabsa bowls, or kids menu items. Ready for pickup or delivery!",
    ctaButton: "Call +966 55 197 3351",
    footerNavHome: "Home",
    footerNavMenu: "Full Menu",
    footerNavKids: "Kids Menu",
    footerNavCall: "Call +966 55 197 3351",
    copyright: "© 2026 Fiesta Spot. All rights reserved. | by veloce labs",
    footerTagline: "SMASH, EAT & REPEAT • Call +966 55 197 3351 • by veloce labs",
  },
  ar: {
    brandName: "Fiesta Spot",
    brandSubtitle: "طعام فاخر",
    tagline: "اضغط، كُل وكرر",
    phoneNumber: "+966 55 197 3351",
    callUs: "اتصل بنا: +966 55 197 3351",
    orderCall: "اطلب واصل",
    navMenu: "قائمة الطعام",
    navKids: "وجبات الأطفال",
    navMascot: "عن فيستا سبوت",
    navCall: "+966 55 197 3351",
    announcement: "فيستا سبوت • اضغط، كُل وكرر • للطلب: +966 55 197 3351",
    loaderText: "فيستا سبوت • اضغط، كُل وكرر",
    heroLabel: "فيستا سبوت",
    heroTitle: "FIESTA SPOT",
    heroScript: "تجربة طهي فاخرة",
    heroDesc: "برغر لحم مكبوس طازج، دجاج مقرمش، بيريا تاكو، باستا كريمية، كبسة وسلطات طازجة. اتصل بنا للطلب: +966 55 197 3351!",
    heroCta: "اتصل بنا: +966 55 197 3351",
    heroMarquee: [
      "لحم مكبوس طازج 100%",
      "بيريا تاكو وكسدية",
      "ستربس دجاج مقرمش",
      "باستا كريمية وكبسة",
      "اتصل بنا: +966 55 197 3351"
    ],
    featuresLabel: "التميز في الطهي",
    featuresTitle: "اضغط كُل وكرر",
    featuresBadge: "جودة فاخرة",
    claimsLeft: [
      "شرائح لحم طازجة ومقرمشة",
      "ستربس دجاج مقرمش",
      "صوص فيستا الخاص"
    ],
    claimsRight: [
      "بيريا تاكو وكسدية",
      "باستا كريمية وكبسة",
      "وجبات أطفال خاصة"
    ],
    menuTitle: "قائمة الطعام الفاخرة",
    menuSubtitle: "برغر لحم مكبوس، بيريا تاكو، باستا كريمية، أرز كبسة فاخر ووجبات أطفال",
    allCategories: "الكل",
    mainsCategory: "البرغر والوجبات",
    pastasCategory: "الباستا والكبسة",
    saladsCategory: "السلطات",
    sidesCategory: "أطباق جانبية",
    kidsCategory: "وجبات الأطفال",
    mealPrice: "وجبة",
    cal: "سعرة",
    sr: "ر.س",
    viewOriginalScans: "عرض صور المنيو الأصلية",
    closeOriginalScans: "إغلاق الصور",
    originalScansTitle: "بطاقات منيو فيستا سبوت الأصلية",
    originalScansSub: "المنيو الكامل المصور مع الأسعار والتفاصيل الغذائية",
    waveLabel: "فيستا سبوت • اضغط، كُل وكرر • للطلب: +966 55 197 3351",
    cutoutLabel: "جودة بدون مساومة",
    cutoutTitleLines: [
      "مكبوس طازج",
      "مليء بالنكهة",
      "والجودة العالية",
      "في كل قضمّة"
    ],
    ctaLabel: "هل تشعر بالجوع؟",
    ctaTitle: "اتصل بنا: +966 55 197 3351",
    ctaDesc: "اطلب البرغر المكبوس الطازج، الراب المقرمش، بيريا تاكو، الباستا الكريمية، الكبسة، أو وجبات الأطفال. جاهز للتوصيل أو الاستلام!",
    ctaButton: "اتصل بنا: +966 55 197 3351",
    footerNavHome: "الرئيسية",
    footerNavMenu: "قائمة الطعام",
    footerNavKids: "وجبات الأطفال",
    footerNavCall: "اتصل بنا: +966 55 197 3351",
    copyright: "© 2026 فيستا سبوت. جميع الحقوق محفوظة. | بواسطة veloce labs",
    footerTagline: "فيستا سبوت • اضغط، كُل وكرر • اتصل بـ +966 55 197 3351 • بواسطة veloce labs",
  }
};
