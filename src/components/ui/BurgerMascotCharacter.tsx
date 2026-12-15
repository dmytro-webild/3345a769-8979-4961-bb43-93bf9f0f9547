import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type BurgerMascotCharacterProps = {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  badgeText?: string;
  className?: string;
};

export default function BurgerMascotCharacter({
  size = "md",
  badgeText = "SMASH, EAT & REPEAT!",
  className,
}: BurgerMascotCharacterProps) {
  const reduce = useReducedMotion();
  const leftEyeRef = useRef<SVGCircleElement>(null);
  const rightEyeRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (reduce) return;
    const handleMove = (e: PointerEvent) => {
      const { innerWidth, innerHeight } = window;
      const xRatio = (e.clientX / innerWidth - 0.5) * 6;
      const yRatio = (e.clientY / innerHeight - 0.5) * 6;

      if (leftEyeRef.current) {
        leftEyeRef.current.setAttribute("cx", (82 + xRatio).toString());
        leftEyeRef.current.setAttribute("cy", (72 + yRatio).toString());
      }
      if (rightEyeRef.current) {
        rightEyeRef.current.setAttribute("cx", (118 + xRatio).toString());
        rightEyeRef.current.setAttribute("cy", (72 + yRatio).toString());
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [reduce]);

  const sizeClasses = {
    sm: "w-36 h-36",
    md: "w-64 h-64",
    lg: "w-80 h-80",
    xl: "w-96 h-96",
    full: "w-full h-full",
  };

  return (
    <div className={cn("relative isolate inline-flex flex-col items-center justify-center select-none group", sizeClasses[size], className)}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative size-full flex items-center justify-center filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)]"
      >
        <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-full overflow-visible">
          {/* White Cartoon Sticker Outline Glow */}
          <g filter="drop-shadow(0px 0px 8px rgba(255, 215, 80, 0.6))">
            <path
              d="M 30 180 C 10 120, 10 60, 60 20 C 120 0, 180 40, 180 100 C 195 160, 150 200, 100 210 Z"
              fill="#ffffff"
              opacity="0.15"
            />
          </g>

          {/* Left Animated Sneaker Leg */}
          <g className="origin-top animate-bounce" style={{ animationDuration: "1.8s" }}>
            <path d="M 68 150 Q 55 175, 48 190" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
            <path d="M 35 190 C 35 180, 60 180, 65 190 C 65 198, 30 198, 35 190 Z" fill="#e31b23" stroke="#1b1b1b" strokeWidth="3" />
            <ellipse cx="44" cy="194" rx="10" ry="3" fill="#ffffff" />
          </g>

          {/* Right Animated Sneaker Leg */}
          <g className="origin-top animate-bounce" style={{ animationDuration: "1.8s", animationDelay: "0.4s" }}>
            <path d="M 132 150 Q 145 175, 152 190" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
            <path d="M 135 190 C 135 180, 165 180, 165 190 C 165 198, 130 198, 135 190 Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="3" />
            <ellipse cx="150" cy="194" rx="10" ry="3" fill="#ffffff" />
          </g>

          {/* Left Arm Holding Spatula */}
          <g>
            <path d="M 38 100 Q 15 90, 10 70" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" fill="none" />
            {/* Spatula Tool */}
            <path d="M 8 70 L 4 45 L 20 45 L 16 70 Z" fill="#cbd5e1" stroke="#1b1b1b" strokeWidth="2" />
            <line x1="8" y1="50" x2="16" y2="50" stroke="#1b1b1b" strokeWidth="1.5" />
            <line x1="9" y1="58" x2="15" y2="58" stroke="#1b1b1b" strokeWidth="1.5" />
          </g>

          {/* Right Arm Waving Fiesta Flag */}
          <g>
            <path d="M 162 100 Q 185 85, 190 60" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" fill="none" />
            {/* Flagpole */}
            <line x1="190" y1="20" x2="190" y2="85" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
            {/* Fiesta Banner Flag */}
            <path d="M 190 25 L 140 38 L 190 55 Z" fill="#e31b23" stroke="#ffd750" strokeWidth="2" />
            <text x="175" y="42" fill="#ffd750" fontSize="8" fontWeight="bold" textAnchor="middle">★</text>
          </g>

          {/* Smashed Burger Body */}
          {/* Top Bun */}
          <path
            d="M 40 75 C 38 35, 162 35, 160 75 Z"
            fill="#f4a804"
            stroke="#1b1b1b"
            strokeWidth="5"
          />

          {/* Sesame Seeds */}
          <ellipse cx="70" cy="52" rx="3.5" ry="2" fill="#ffffff" transform="rotate(-15 70 52)" />
          <ellipse cx="100" cy="46" rx="3.5" ry="2" fill="#ffffff" />
          <ellipse cx="130" cy="52" rx="3.5" ry="2" fill="#ffffff" transform="rotate(15 130 52)" />
          <ellipse cx="85" cy="60" rx="3" ry="1.8" fill="#ffffff" transform="rotate(-8 85 60)" />
          <ellipse cx="115" cy="60" rx="3" ry="1.8" fill="#ffffff" transform="rotate(8 115 60)" />

          {/* Party Flame Crown on Bun */}
          <polygon points="100,10 110,32 125,20 120,38 138,32 124,45 80,45 62,32 80,38 75,20 90,32" fill="#ffd750" stroke="#e31b23" strokeWidth="2" />
          <polygon points="100,16 106,32 116,24 112,36 126,32 114,42 86,42 74,32 88,36 84,24 94,32" fill="#e31b23" />

          {/* Expressive Cartoon Mascot Eyes */}
          <g>
            {/* White Eyeballs */}
            <circle cx="82" cy="72" r="16" fill="#ffffff" stroke="#1b1b1b" strokeWidth="3" />
            <circle cx="118" cy="72" r="16" fill="#ffffff" stroke="#1b1b1b" strokeWidth="3" />
            {/* Animated Pupils */}
            <circle ref={leftEyeRef} cx="82" cy="72" r="7" fill="#1b1b1b" />
            <circle ref={rightEyeRef} cx="118" cy="72" r="7" fill="#1b1b1b" />
            {/* Eye Highlights */}
            <circle cx="85" cy="69" r="2.5" fill="#ffffff" />
            <circle cx="121" cy="69" r="2.5" fill="#ffffff" />
          </g>

          {/* Big Cheerful Smile with Tongue */}
          <path d="M 80 92 Q 100 112, 120 92" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 90 98 Q 100 112, 110 98" fill="#e31b23" />

          {/* Melted Cheese Layer Drips */}
          <path
            d="M 34 75 Q 50 88, 65 77 Q 80 95, 100 78 Q 120 96, 135 77 Q 150 90, 166 75 L 164 86 Q 148 98, 134 85 Q 118 104, 100 86 Q 82 103, 64 85 Q 48 96, 36 84 Z"
            fill="#ffd750"
            stroke="#1b1b1b"
            strokeWidth="2.5"
          />

          {/* Double Smashed Beef Patty Layer */}
          <path
            d="M 30 84 C 30 80, 170 80, 170 84 L 168 102 C 168 106, 32 106, 32 102 Z"
            fill="#651a0b"
            stroke="#1b1b1b"
            strokeWidth="4"
          />
          {/* Grill Marks */}
          <line x1="55" y1="87" x2="68" y2="99" stroke="#3b0c04" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="87" x2="101" y2="99" stroke="#3b0c04" strokeWidth="3" strokeLinecap="round" />
          <line x1="122" y1="87" x2="135" y2="99" stroke="#3b0c04" strokeWidth="3" strokeLinecap="round" />

          {/* Crunchy Crispy Chicken & Lettuce Ribbons */}
          <path
            d="M 26 102 Q 40 114, 55 104 Q 70 116, 88 104 Q 106 116, 124 104 Q 142 116, 156 104 Q 170 114, 174 102 L 170 110 Q 156 122, 140 110 Q 122 122, 100 110 Q 78 122, 60 110 Q 42 122, 28 108 Z"
            fill="#2e8b57"
            stroke="#1b1b1b"
            strokeWidth="2.5"
          />

          {/* Bottom Toasted Bun */}
          <path
            d="M 38 110 C 38 145, 162 145, 162 110 Z"
            fill="#e69500"
            stroke="#1b1b1b"
            strokeWidth="4.5"
          />

          {/* Starburst Sparkles around Mascot */}
          <polygon points="25,40 28,47 35,48 30,53 32,60 25,56 18,60 20,53 15,48 22,47" fill="#ffd750" />
          <polygon points="175,45 178,52 185,53 180,58 182,65 175,61 168,65 170,58 165,53 172,52" fill="#ffd750" />
        </svg>
      </motion.div>

      {badgeText && (
        <span className="mt-2 -rotate-3 rounded-full bg-accent px-4 py-1.5 font-[family-name:var(--font-heading)] text-sm font-black uppercase text-accent-foreground shadow-[0_4px_12px_rgba(0,0,0,0.15)] ring-2 ring-card">
          {badgeText}
        </span>
      )}
    </div>
  );
}

