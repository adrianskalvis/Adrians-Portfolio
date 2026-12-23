import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, type RefObject } from "react";
import { clearTone, setTone, type Tone } from "@/lib/page-tone";

/* Tints the page while an element is on screen: 0 when it is about half a screen away from
   the centre line, 1 when it sits on it. */
export const usePageTone = (ref: RefObject<HTMLElement>, id: string, tone: Tone) => {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const amount = useTransform(scrollYProgress, (p) => {
    const v = Math.max(0, 1 - Math.abs(p - 0.5) / 0.36);
    return v * v * (3 - 2 * v);
  });
  useMotionValueEvent(amount, "change", (v) => setTone(id, tone, v));
  useEffect(() => {
    setTone(id, tone, amount.get());
    return () => clearTone(id);
  }, [id, tone, amount]);
};
