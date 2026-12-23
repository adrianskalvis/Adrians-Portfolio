import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ViewerImage } from "./ImageViewer";
import "./FirstPrompts.css";

/* Two image sets from 7 August 2022, the first experiments with AI. Each set has four pictures. */
const SETS = [
  { name: "trees", altKey: "skills.firstPromptsTrees" },
  { name: "storm", altKey: "skills.firstPromptsStorm" },
] as const;

/* One strip of eight pictures. It slides along with the page until the visitor takes hold of
   it; after that it stays where they leave it. A tap opens the whole set. */
const FirstPrompts = ({ onOpen }: { onOpen: (image: ViewerImage) => void }) => {
  const { t } = useLanguage();
  const stripRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const drag = useRef({ from: 0, left: 0, moved: false, on: false });
  const reduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({ target: stripRef, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const strip = stripRef.current;
    if (!strip || touched.current || reduceMotion) return;
    strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) * Math.min(1, Math.max(0, (p - 0.1) / 0.7));
  });

  return (
    <div className="first-prompts">
      <p>{t("skills.firstPrompts")}</p>
      <div
        ref={stripRef}
        className="first-prompts__strip"
        onWheel={(event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) touched.current = true;
        }}
        onTouchStart={() => {
          touched.current = true;
        }}
        /* Fingers scroll the strip natively; a mouse gets to drag it. */
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") return;
          touched.current = true;
          drag.current = { from: event.clientX, left: event.currentTarget.scrollLeft, moved: false, on: true };
        }}
        onPointerMove={(event) => {
          const d = drag.current;
          if (!d.on) return;
          if (event.buttons === 0) {
            d.on = false;
            return;
          }
          if (Math.abs(event.clientX - d.from) > 4) d.moved = true;
          event.currentTarget.scrollLeft = d.left - (event.clientX - d.from);
        }}
        onPointerUp={() => {
          drag.current.on = false;
        }}
      >
        {SETS.flatMap((set) =>
          [1, 2, 3, 4].map((number) => (
            <button
              key={`${set.name}-${number}`}
              type="button"
              aria-haspopup="dialog"
              aria-label={`${t(set.altKey)}, ${number} / 4`}
              onClick={() => {
                if (drag.current.moved) {
                  drag.current.moved = false;
                  return;
                }
                onOpen({ src: `/stories/ai-2022-${set.name}.webp`, alt: String(t(set.altKey)) });
              }}
            >
              <img
                src={`/stories/ai-2022-${set.name}-${number}.webp`}
                alt=""
                width={440}
                height={440}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </button>
          )),
        )}
      </div>
    </div>
  );
};

export default FirstPrompts;
