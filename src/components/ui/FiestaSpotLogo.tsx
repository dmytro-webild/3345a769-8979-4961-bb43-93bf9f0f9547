import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FiestaSpotLogoProps = {
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg" | "xl" | "full";
  className?: string;
};

export default function FiestaSpotLogo({ size = "md", className }: FiestaSpotLogoProps) {
  const sizeMap = {
    sm: "text-lg",
    md: "text-xl md:text-2xl",
    lg: "text-3xl",
    xl: "text-4xl",
    full: "text-2xl",
  };

  return (
    <div className={cn("inline-flex items-center gap-2 font-[family-name:var(--font-heading)] uppercase select-none group", className)}>
      {/* Pure, High-End Wordmark Branding - Forced LTR to prevent reversal in Arabic mode */}
      <div dir="ltr" className={cn("font-black tracking-wider leading-none flex items-center gap-1.5", sizeMap[size])}>
        <span className="text-primary font-black tracking-tight drop-shadow-sm transition-colors duration-300 group-hover:text-red-500">
          FIESTA
        </span>
        <span className="text-accent font-black tracking-tight drop-shadow-sm transition-colors duration-300 group-hover:text-amber-500">
          SPOT
        </span>
        <span className="inline-block size-1.5 rounded-full bg-accent animate-pulse ml-0.5" />
      </div>
    </div>
  );
}
