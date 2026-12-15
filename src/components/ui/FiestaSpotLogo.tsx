import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FiestaSpotLogoProps = {
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg" | "xl" | "full";
  className?: string;
};

export default function FiestaSpotLogo({ variant = "full", size = "md", className }: FiestaSpotLogoProps) {
  const sizeMap = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-18 w-18",
    full: "h-full w-full",
  };

  return (
    <div className={cn("inline-flex items-center gap-2.5 font-[family-name:var(--font-heading)] uppercase select-none group", className)}>
      {/* Fiesta Spot Vector Burger Emblem Icon */}
      <div className={cn("relative shrink-0 aspect-square flex items-center justify-center transition-transform duration-300 group-hover:scale-105", sizeMap[size])}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-full filter drop-shadow-md">
          {/* Outer Fiesta Badge Ring with Starburst Points */}
          <circle cx="50" cy="50" r="47" fill="#c4131a" stroke="#ffd750" strokeWidth="3" />
          <circle cx="50" cy="50" r="42" fill="#1b1b1b" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Smashed Burger Top Bun with Sesame Seeds */}
          <path d="M 22 40 C 22 22, 78 22, 78 40 Z" fill="#f4a804" stroke="#ffffff" strokeWidth="2.5" />
          <ellipse cx="36" cy="30" rx="2" ry="1.2" fill="#ffffff" transform="rotate(-15 36 30)" />
          <ellipse cx="50" cy="27" rx="2" ry="1.2" fill="#ffffff" />
          <ellipse cx="64" cy="30" rx="2" ry="1.2" fill="#ffffff" transform="rotate(15 64 30)" />
          <ellipse cx="43" cy="34" rx="1.8" ry="1" fill="#ffffff" transform="rotate(-8 43 34)" />
          <ellipse cx="58" cy="34" rx="1.8" ry="1" fill="#ffffff" transform="rotate(8 58 34)" />

          {/* Festive Flame / Crown Peak on Bun */}
          <polygon points="50,10 54,20 62,14 57,24 67,22 59,29 41,29 33,22 43,24 38,14 46,20" fill="#ffd750" stroke="#c4131a" strokeWidth="1" />

          {/* Melted Fiesta Cheese Layer Drips */}
          <path d="M 20 40 Q 30 47, 38 42 Q 46 49, 54 42 Q 62 49, 70 42 Q 78 47, 80 40 L 78 45 Q 68 51, 60 46 Q 52 51, 44 46 Q 36 51, 26 46 L 20 40 Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1" />

          {/* Smashed Beef Patty Layer with Crisp Lacy Edges */}
          <path d="M 16 45 C 16 43, 84 43, 84 45 L 82 53 C 82 55, 18 55, 18 53 Z" fill="#7a2412" stroke="#ffffff" strokeWidth="2" />
          <line x1="28" y1="46" x2="34" y2="52" stroke="#4a1207" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="46" x2="54" y2="52" stroke="#4a1207" strokeWidth="2" strokeLinecap="round" />
          <line x1="66" y1="46" x2="72" y2="52" stroke="#4a1207" strokeWidth="2" strokeLinecap="round" />

          {/* Fresh Crisp Lettuce Layer */}
          <path d="M 16 53 Q 24 58, 32 53 Q 40 58, 48 53 Q 56 58, 64 53 Q 72 58, 84 53 L 80 57 Q 72 61, 64 57 Q 56 61, 48 57 Q 40 61, 32 57 L 16 53 Z" fill="#2e8b57" stroke="#1b1b1b" strokeWidth="1" />

          {/* Bottom Toasted Bun */}
          <path d="M 24 57 C 24 66, 76 66, 76 57 Z" fill="#e69500" stroke="#ffffff" strokeWidth="2" />

          {/* Fiery Chili Accents */}
          <path d="M 83 24 C 85 18, 91 20, 89 26 C 87 28, 84 26, 83 24 Z" fill="#ff4500" />
          <path d="M 17 26 C 15 20, 9 22, 11 28 C 13 30, 16 28, 17 26 Z" fill="#ff4500" />

          {/* Fiesta Sparkle Star Badge */}
          <polygon points="50,4 52,11 59,12 54,17 56,24 50,20 44,24 46,17 41,12 48,11" fill="#ffd750" stroke="#1b1b1b" strokeWidth="1" />
        </svg>
      </div>

      {/* Typography for full logo */}
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-heading)] font-black text-primary tracking-tight text-[1.25em] drop-shadow-sm flex items-center gap-1">
            FIESTA<span className="text-accent">SPOT</span>
          </span>
          <span className="text-[0.48em] tracking-[0.25em] font-bold text-foreground/80 uppercase font-sans">
            Smash • Eat • Repeat
          </span>
        </div>
      )}
    </div>
  );
}
