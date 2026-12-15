import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Utensils, Flame, Sparkles, ChefHat, Heart, Zap } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FoodIconKind =
  | "smash-burger"
  | "birria-taco"
  | "crispy-chicken"
  | "pasta-kabsa"
  | "mexican-fries"
  | "fiesta-sauce";

type FoodIconBadgeProps = {
  kind: FoodIconKind;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  label?: string;
  showLabel?: boolean;
  className?: string;
};

export default function FoodIconBadge({
  kind,
  size = "md",
  label,
  showLabel,
  className,
}: FoodIconBadgeProps) {
  const displayLabel = showLabel ?? !!label;
  const sizeMap = {
    sm: "size-14 text-xs",
    md: "size-24 text-sm",
    lg: "size-36 text-base",
    xl: "size-48 text-lg",
    full: "size-full text-base",
  };

  const renderGraphic = () => {
    switch (kind) {
      case "smash-burger":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="size-full">
            <circle cx="50" cy="50" r="46" fill="#f4a804" stroke="#ffffff" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="#e31b23" />
            {/* Smashed Burger Vector */}
            <path d="M 22 40 C 22 24, 78 24, 78 40 Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="2" />
            <ellipse cx="36" cy="31" rx="2" ry="1.2" fill="#ffffff" transform="rotate(-12 36 31)" />
            <ellipse cx="50" cy="28" rx="2" ry="1.2" fill="#ffffff" />
            <ellipse cx="64" cy="31" rx="2" ry="1.2" fill="#ffffff" transform="rotate(12 64 31)" />
            {/* Melted Cheese */}
            <path d="M 20 40 Q 35 48, 50 42 Q 65 48, 80 40 L 78 45 Q 65 52, 50 46 Q 35 52, 22 45 Z" fill="#ffd750" />
            {/* Double Smashed Patties */}
            <path d="M 16 45 C 16 43, 84 43, 84 45 L 82 53 C 82 55, 18 55, 18 53 Z" fill="#651a0b" stroke="#1b1b1b" strokeWidth="1.5" />
            <line x1="28" y1="46" x2="34" y2="52" stroke="#3b0c04" strokeWidth="2" />
            <line x1="48" y1="46" x2="54" y2="52" stroke="#3b0c04" strokeWidth="2" />
            <line x1="66" y1="46" x2="72" y2="52" stroke="#3b0c04" strokeWidth="2" />
            {/* Fresh Lettuce */}
            <path d="M 18 53 Q 32 60, 46 54 Q 60 60, 74 54 Q 82 58, 84 53 L 80 57 Q 66 63, 50 57 Q 34 63, 20 57 Z" fill="#2e8b57" />
            {/* Bottom Bun */}
            <path d="M 24 57 C 24 67, 76 67, 76 57 Z" fill="#e69500" stroke="#1b1b1b" strokeWidth="2" />
            <Sparkles className="absolute top-2 right-2 size-5 text-yellow-300 animate-pulse" />
          </svg>
        );

      case "birria-taco":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="size-full">
            <circle cx="50" cy="50" r="46" fill="#e31b23" stroke="#ffd750" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="#1b1b1b" />
            {/* Folded Crispy Birria Taco */}
            <path d="M 18 68 Q 50 18, 82 68 Z" fill="#f4a804" stroke="#ffffff" strokeWidth="2.5" />
            <path d="M 24 68 Q 50 32, 76 68 Z" fill="#7a2412" />
            {/* Shredded Beef & Cilantro */}
            <circle cx="42" cy="52" r="3" fill="#2e8b57" />
            <circle cx="58" cy="54" r="3" fill="#2e8b57" />
            <circle cx="50" cy="46" r="2.5" fill="#ffffff" />
            <ellipse cx="36" cy="58" rx="4" ry="2" fill="#ffd750" />
            <ellipse cx="64" cy="58" rx="4" ry="2" fill="#ffd750" />
            {/* Lime Wedge */}
            <path d="M 22 72 Q 32 62, 38 72 Z" fill="#2e8b57" stroke="#ffffff" strokeWidth="1" />
            <Flame className="absolute top-2 left-2 size-5 text-orange-400 animate-bounce" />
          </svg>
        );

      case "crispy-chicken":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="size-full">
            <circle cx="50" cy="50" r="46" fill="#ffd750" stroke="#e31b23" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="#f4a804" />
            {/* Golden Crispy Chicken Tender */}
            <path d="M 28 72 Q 22 32, 62 26 Q 84 36, 68 72 Z" fill="#e31b23" stroke="#ffffff" strokeWidth="2.5" />
            <path d="M 33 66 Q 28 38, 60 32 Q 76 40, 64 66 Z" fill="#e69500" />
            {/* Crisp Texture Specs */}
            <circle cx="42" cy="45" r="2" fill="#ffd750" />
            <circle cx="52" cy="52" r="2.5" fill="#ffd750" />
            <circle cx="48" cy="38" r="1.5" fill="#ffffff" />
            <circle cx="58" cy="44" r="2" fill="#ffffff" />
            {/* Bone End */}
            <line x1="26" y1="74" x2="16" y2="84" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
            <Zap className="absolute bottom-2 right-2 size-5 text-red-600" />
          </svg>
        );

      case "pasta-kabsa":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="size-full">
            <circle cx="50" cy="50" r="46" fill="#1b1b1b" stroke="#ffd750" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="#e31b23" />
            {/* Bowl of Creamy Pasta & Spiced Kabsa */}
            <path d="M 18 46 C 18 74, 82 74, 82 46 Z" fill="#ffffff" stroke="#ffd750" strokeWidth="2.5" />
            <ellipse cx="50" cy="46" rx="30" ry="9" fill="#ffd750" />
            <ellipse cx="50" cy="45" rx="22" ry="6" fill="#f4a804" />
            {/* Steam Swirls */}
            <path d="M 38 36 Q 40 22, 44 32" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M 50 34 Q 52 20, 56 30" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M 62 36 Q 64 22, 68 32" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
            <Utensils className="absolute top-2 left-2 size-5 text-yellow-300" />
          </svg>
        );

      case "mexican-fries":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="size-full">
            <circle cx="50" cy="50" r="46" fill="#2e8b57" stroke="#ffffff" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="#f4a804" />
            {/* Red Fiesta Carton */}
            <path d="M 28 48 L 34 82 L 66 82 L 72 48 Z" fill="#e31b23" stroke="#ffffff" strokeWidth="2" />
            {/* Seasoned Crinkle Cut Fries */}
            <rect x="32" y="24" width="7" height="32" rx="3.5" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1" transform="rotate(-14 35 40)" />
            <rect x="43" y="18" width="7" height="36" rx="3.5" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1" transform="rotate(-4 46 36)" />
            <rect x="53" y="20" width="7" height="35" rx="3.5" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1" transform="rotate(6 56 37)" />
            <rect x="62" y="26" width="7" height="30" rx="3.5" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1" transform="rotate(16 65 41)" />
            <ChefHat className="absolute bottom-2 left-2 size-5 text-white" />
          </svg>
        );

      case "fiesta-sauce":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="size-full">
            <circle cx="50" cy="50" r="46" fill="#e31b23" stroke="#ffd750" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="#ffd750" />
            {/* Dip Bowl with Signature Fiesta Sauce */}
            <path d="M 22 48 C 22 74, 78 74, 78 48 Z" fill="#1b1b1b" stroke="#ffffff" strokeWidth="2.5" />
            <ellipse cx="50" cy="48" rx="26" ry="8" fill="#e31b23" />
            {/* Dipping Tortilla Chip */}
            <path d="M 46 28 L 58 20 L 52 46 Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1.5" />
            <Heart className="absolute top-2 right-2 size-5 text-red-500 fill-red-500" />
          </svg>
        );
    }
  };

  const getLabel = () => {
    if (label) return label;
    switch (kind) {
      case "smash-burger":
        return "Smashed Patties";
      case "birria-taco":
        return "Birria Tacos";
      case "crispy-chicken":
        return "Crispy Chicken";
      case "pasta-kabsa":
        return "Pastas & Kabsa";
      case "mexican-fries":
        return "Mexican Fries";
      case "fiesta-sauce":
        return "Fiesta Sauce";
    }
  };

  return (
    <div className={cn("relative inline-flex flex-col items-center justify-center select-none group", sizeMap[size], className)}>
      <div className="relative flex-1 min-h-0 w-full rounded-full shadow-[0_0_0_0.4vw_var(--title-stroke-color,var(--card))] overflow-hidden transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
        {renderGraphic()}
      </div>
      {displayLabel && (
        <span className="mt-1 text-center font-[family-name:var(--font-heading)] font-black uppercase text-primary tracking-tight whitespace-nowrap drop-shadow-sm text-[0.75em] leading-none shrink-0">
          {getLabel()}
        </span>
      )}
    </div>
  );
}
