import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Award, Sparkles } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type BurgerMascotCharacterProps = {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  badgeText?: string;
  className?: string;
};

export default function BurgerMascotCharacter({
  size = "md",
  badgeText = "SMASH, EAT & REPEAT",
  className,
}: BurgerMascotCharacterProps) {
  const sizeClasses = {
    sm: "w-28 h-28",
    md: "w-44 h-44",
    lg: "w-60 h-60",
    xl: "w-72 h-72",
    full: "w-full h-full aspect-square",
  };

  return (
    <div className={cn("relative isolate inline-flex flex-col items-center justify-center select-none group", sizeClasses[size], className)}>
      <div className="relative size-full rounded-full bg-gradient-to-br from-card via-muted to-card border border-amber-500/30 p-4 flex flex-col items-center justify-center text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-1 rounded-full border border-dashed border-accent/40" />
        <div className="p-3 rounded-full bg-primary/10 text-accent mb-1 border border-accent/20">
          <Award className="size-8 md:size-10 text-accent" />
        </div>
        <span className="font-[family-name:var(--font-heading)] font-black text-xs md:text-sm tracking-wider uppercase text-foreground/90">
          Fiesta Spot
        </span>
        <span className="text-[0.65rem] md:text-xs text-accent font-bold uppercase tracking-widest flex items-center gap-1">
          <Sparkles className="size-3" /> Gourmet Quality
        </span>
      </div>

      {badgeText && (
        <span className="mt-2 rounded-full bg-accent px-3 py-1 font-[family-name:var(--font-heading)] text-xs font-bold uppercase text-accent-foreground shadow-md border border-amber-400/30">
          {badgeText}
        </span>
      )}
    </div>
  );
}
