import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Utensils, Flame, ChefHat, Heart, Zap, Award } from "lucide-react";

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
    sm: "size-12 text-xs",
    md: "size-20 text-sm",
    lg: "size-32 text-base",
    xl: "size-40 text-lg",
    full: "size-full text-base",
  };

  const renderIcon = () => {
    switch (kind) {
      case "smash-burger":
        return <Award className="size-1/2 text-primary stroke-[1.8]" />;
      case "birria-taco":
        return <Flame className="size-1/2 text-amber-500 stroke-[1.8]" />;
      case "crispy-chicken":
        return <Zap className="size-1/2 text-amber-400 stroke-[1.8]" />;
      case "pasta-kabsa":
        return <Utensils className="size-1/2 text-primary stroke-[1.8]" />;
      case "mexican-fries":
        return <ChefHat className="size-1/2 text-amber-400 stroke-[1.8]" />;
      case "fiesta-sauce":
        return <Heart className="size-1/2 text-primary stroke-[1.8]" />;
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
      <div className="relative flex-1 min-h-0 w-full rounded-full bg-card/90 border border-amber-500/30 shadow-[0_8px_20px_rgba(0,0,0,0.4)] backdrop-blur-md overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-amber-400/60 flex items-center justify-center p-2">
        <div className="absolute inset-1 rounded-full border border-dashed border-white/10" />
        {renderIcon()}
      </div>
      {displayLabel && (
        <span className="mt-1.5 text-center font-[family-name:var(--font-heading)] font-bold uppercase text-foreground/90 tracking-wider whitespace-nowrap text-[0.75em] leading-none shrink-0">
          {getLabel()}
        </span>
      )}
    </div>
  );
}
