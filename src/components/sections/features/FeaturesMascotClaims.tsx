import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import PeelSticker from "@/components/animation/PeelSticker";
import WaveEdge from "@/components/animation/WaveEdge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";
import BurgerMascotCharacter from "@/components/ui/BurgerMascotCharacter";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Sticker = { imageSrc: string; imageAlt?: string; cutout?: boolean };

type FeaturesMascotClaimsProps = {
  label?: string;
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  cutout?: boolean;
  claimsLeft: string[];
  claimsRight: string[];
  badge?: string;
  stickers?: Sticker[];
  eyes?: boolean;
  eyesTop?: string;
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  useMascotComponent?: boolean;
  ariaLabel?: string;
  className?: string;
};

const Eye = ({ side, top, pupilRef }: { side: "left" | "right"; top: string; pupilRef: (el: HTMLDivElement | null) => void }) => (
  <div aria-hidden="true" style={{ top }} className={cn("absolute aspect-[2/3] w-[7.5%]", side === "left" ? "left-[36%]" : "right-[36%]")}>
    <svg
      viewBox="0 0 100 40"
      className={cn("absolute bottom-[calc(100%+8%)] left-1/2 w-[160%] -translate-x-1/2 overflow-visible text-[var(--title-stroke-color,var(--card))]", side === "right" && "-scale-x-100")}
    >
      <path d="" fill="none" stroke="currentColor" strokeWidth={9} strokeLinecap="round" />
    </svg>
    <div className="absolute inset-0 rounded-[50%] bg-card">
      <div ref={pupilRef} className="absolute inset-0">
        <div className="absolute left-[50%] top-1/2 aspect-[2.2/3] w-[38%] -translate-y-1/2 rounded-[50%] bg-foreground" />
      </div>
    </div>
  </div>
);

const FeaturesMascotClaims = ({
  label,
  title,
  imageSrc,
  imageAlt = "",
  cutout = false,
  claimsLeft,
  claimsRight,
  badge,
  stickers = [],
  eyes = false,
  eyesTop = "14%",
  edges = "both",
  topColor = "var(--background)",
  useMascotComponent = true,
  ariaLabel,
  className,
}: FeaturesMascotClaimsProps) => {
  const reduce = useReducedMotion();
  const pupils = useRef<(HTMLDivElement | null)[]>([]);
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";
  const [stickerA, stickerB] = stickers;

  useEffect(() => {
    if (!eyes || reduce) return;
    const move = (event: PointerEvent) => {
      const angle = (Math.atan2(event.clientY - window.innerHeight / 2, event.clientX - window.innerWidth / 2) * 180) / Math.PI;
      pupils.current.forEach((el) => el && (el.style.transform = `rotate(${angle}deg)`));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [eyes, reduce]);

  return (
    <section
      aria-label={ariaLabel || title}
      data-nav-theme="light"
      className={cn(
        "relative isolate z-[1] overflow-x-clip bg-deep text-deep-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-deep" />}

      <div
        className={cn(
          "relative mx-auto w-[var(--container)]",
          bottom ? "pb-[calc(var(--section-space)+var(--wave-h)*0.8)]" : "pb-[var(--section-space)]",
          top ? "pt-[calc(var(--section-space)+var(--wave-h)*0.6)]" : "pt-[var(--section-space)]"
        )}
      >
        {stickerA && (
          <PeelSticker
            imageSrc={stickerA.imageSrc}
            imageAlt={stickerA.imageAlt}
            cutout={stickerA.cutout}
            className={cn("absolute left-[2vw] z-10 aspect-square w-[14vw] max-md:w-[22vw]", top ? "top-[calc(var(--wave-h)*0.9)]" : "top-[var(--section-space)]")}
          />
        )}
        {stickerB && (
          <PeelSticker
            imageSrc={stickerB.imageSrc}
            imageAlt={stickerB.imageAlt}
            cutout={stickerB.cutout}
            delay={0.15}
            className={cn("absolute right-0 z-10 aspect-square w-[16vw] max-md:w-[22vw]", top ? "top-[calc(var(--wave-h)*1.9)] max-md:top-[calc(var(--wave-h)*0.9)]" : "top-[calc(var(--section-space)*2)]")}
          />
        )}

        <div className="relative flex flex-col items-center text-center max-md:pt-[16vw]">
          {label && (
            <p className="relative z-0 mb-[calc(var(--text-h3)*0.9)] w-fit max-w-full -rotate-[8deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-deep opacity-[0.65] [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill]">
              {label}
            </p>
          )}
          <PopWords
            text={title}
            tag="h2"
            size="var(--text-h1)"
            className="relative z-10 w-full max-w-[75vw] max-md:max-w-full font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-balance [overflow-wrap:break-word]"
          />
        </div>

        <div className="relative mt-[calc(var(--section-space)*0.5)] grid grid-cols-2 gap-x-[var(--gap)] gap-y-[calc(var(--gap)*2)] lg:block">
          <div className={cn("relative col-span-2 mx-auto max-w-none flex justify-center items-center py-4", cutout ? "w-full lg:w-[80vw]" : "w-[90%] lg:w-[48vw]")}>
            {useMascotComponent ? (
              <BurgerMascotCharacter size="xl" badgeText={badge} className="max-w-full" />
            ) : !cutout ? (
              <div className="aspect-square w-full overflow-hidden rounded-full shadow-[0_0_0_0.6vw_var(--title-stroke-color,var(--card))]">
                <Media src={imageSrc || ""} alt={imageAlt} aria-hidden={!imageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
            ) : (
              <Media src={imageSrc || ""} alt={imageAlt} aria-hidden={!imageAlt} loading="lazy" decoding="async" className="aspect-square w-full object-contain" />
            )}
            {eyes && !useMascotComponent && (
              <>
                <Eye side="left" top={eyesTop} pupilRef={(el) => { pupils.current[0] = el; }} />
                <Eye side="right" top={eyesTop} pupilRef={(el) => { pupils.current[1] = el; }} />
              </>
            )}
            {badge && !useMascotComponent && (
              <p className="absolute bottom-[12%] right-[10%] w-min max-w-[40%] rotate-[15deg] text-center font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.85] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0.067em)*3)_var(--title-stroke-color,var(--card))] [paint-order:stroke_fill] [overflow-wrap:break-word]">
                {badge}
              </p>
            )}
          </div>
          <div className="z-10 flex min-w-0 flex-col lg:absolute lg:bottom-[14%] lg:left-0">
            {claimsLeft.map((claim, i) => (
              <MaskedLineReveal
                key={i}
                text={claim}
                tag="p"
                delay={i * 0.15}
                duration={1.4}
                from="100%"
                ease={[0.23, 1, 0.32, 1]}
                margin=""
                className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.1] uppercase whitespace-normal [overflow-wrap:anywhere] lg:whitespace-nowrap lg:[overflow-wrap:normal]"
              />
            ))}
          </div>
          <div className="z-10 flex min-w-0 flex-col text-right lg:absolute lg:bottom-[14%] lg:right-0">
            {claimsRight.map((claim, i) => (
              <MaskedLineReveal
                key={i}
                text={claim}
                tag="p"
                delay={i * 0.15}
                duration={1.4}
                from="100%"
                ease={[0.23, 1, 0.32, 1]}
                margin=""
                className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.1] uppercase whitespace-normal [overflow-wrap:anywhere] lg:whitespace-nowrap lg:[overflow-wrap:normal]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesMascotClaims;
