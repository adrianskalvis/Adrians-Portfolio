import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue, type PanInfo } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMediaQuery } from "@/hooks/use-media-query";
import { glideBy } from "@/lib/smooth-scroll";
import { pick } from "./stories/copy";
import { lifeStories, type LifeStory } from "./stories/lifeStories";
import "./IdeaCards.css";

/* The cards come in from the right as a loose pile and settle into an even row while the
   visitor scrolls. The stage stays in place only as long as that takes:
   - desktop: all four fit, so each card flies to its own place in the row
   - phones: one card fills the screen, so the row also travels left, and a sideways swipe
     moves it too
   With reduced motion there is no stage at all, only the finished row. */

const NUMERALS = ["I", "II", "III", "IV"];

/* Where a card waits before it settles: x and y in shares of the screen, measured from its
   place in the row, and its turn in degrees. */
type Scatter = { x: number; y: number; turn: number };
const DESKTOP: Scatter[] = [
  { x: 0.56, y: 0.05, turn: -13 },
  { x: 0.42, y: -0.12, turn: 9 },
  { x: 0.16, y: 0.16, turn: -7 },
  { x: 0.1, y: -0.05, turn: 15 },
];
const PHONE: Scatter[] = [
  { x: 0.1, y: 0.04, turn: -9 },
  { x: -0.2, y: -0.07, turn: 11 },
  { x: -0.42, y: 0.1, turn: -14 },
  { x: -0.6, y: -0.04, turn: 8 },
];

/* Scroll distance the stage stays pinned for, in screens. Phones add the width of the row. */
const DESKTOP_HOLD = 0.95;
const PHONE_HOLD = 0.35;
/* Everything has arrived a little before the stage lets go, so the finished row can be seen. */
const DONE = 0.94;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 2;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

type CardProps = {
  story: LifeStory;
  index: number;
  progress: MotionValue<number>;
  /** Progress at which the stage has filled the screen and stays in place. */
  pinnedAt: number;
  moving: boolean;
  wide: boolean;
  /** Covers further right would otherwise load only once they are already on screen. */
  eager: boolean;
  onOpen: (story: LifeStory) => void;
};

const Card = ({ story, index, progress, pinnedAt, moving, wide, eager, onOpen }: CardProps) => {
  const { lang } = useLanguage();
  const from = (wide ? DESKTOP : PHONE)[index];

  /* 1 while the card is still loose, 0 once it lies in the row. Cards settle one after the
     other: on desktop at an even pace, on phones as the travelling row brings them in. */
  const loose = useTransform(progress, (p) => {
    const length = wide ? 0.43 : 0.3;
    const end = wide ? 0.65 + index * 0.09 : pinnedAt + (DONE - pinnedAt) * (index / (lifeStories.length - 1)) * 0.96;
    return 1 - easeInOut(clamp((p - end + length) / length));
  });
  /* Text of cards that lie on top of each other would be unreadable, so it comes in last. */
  const textOpacity = useTransform(loose, (v) => clamp(1 - v * 2.5));
  const x = useTransform(loose, (v) => `${v * from.x * 100}vw`);
  const y = useTransform(loose, (v) => `${v * from.y * 100}vh`);
  const rotate = useTransform(loose, (v) => v * from.turn);

  return (
    <motion.li style={moving ? { x, y, rotate, zIndex: lifeStories.length - index } : undefined}>
      <button type="button" className="story-card" aria-haspopup="dialog" onClick={() => onOpen(story)}>
        <span className="story-card__frame">
          <img
            src={story.cover.src}
            alt=""
            width={story.cover.width}
            height={story.cover.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
          <span className="story-card__expand glass-icon-button" aria-hidden="true">
            <Maximize2 />
          </span>
        </span>
        <motion.span className="story-card__text" style={moving ? { opacity: textOpacity } : undefined}>
          <span className="story-card__name">
            <span className="story-card__numeral">{NUMERALS[index]}</span>
            {pick(story.name, lang)}
          </span>
          <span className="story-card__teaser">{pick(story.teaser, lang)}</span>
        </motion.span>
      </button>
    </motion.li>
  );
};

const IdeaCards = ({ onOpen }: { onOpen: (story: LifeStory) => void }) => {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const moving = !(useReducedMotion() ?? false);
  const wide = useMediaQuery("(min-width: 1024px)");

  /* How far the row reaches past the screen, and the pinned distance that follows from it. */
  const [reach, setReach] = useState(0);
  const [hold, setHold] = useState<number | null>(null);
  const [pinnedAt, setPinnedAt] = useState(0.5);
  const near = useInView(trackRef, { once: true, margin: "100% 0px" });
  useEffect(() => {
    const row = rowRef.current;
    if (!row || !moving) return;
    const measure = () => {
      // offsetLeft ignores the transforms, scrollWidth would count the loose cards.
      const last = row.lastElementChild as HTMLElement;
      const edge = parseFloat(getComputedStyle(row).paddingRight) || 0;
      const overflow = wide ? 0 : Math.max(0, last.offsetLeft + last.offsetWidth + edge - row.clientWidth);
      const screen = window.innerHeight;
      const pinned = overflow + screen * (wide ? DESKTOP_HOLD : PHONE_HOLD);
      setReach(overflow);
      setHold(pinned);
      setPinnedAt(screen / (screen + pinned));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, [moving, wide]);

  /* 0 when the stage enters at the bottom of the screen, 1 when it is let go again. */
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end end"] });
  const rowX = useTransform(scrollYProgress, (p) => {
    if (wide) return "0px";
    // While the stage rises the row slides in from the centre; once it is pinned it travels left.
    const arrive = easeOut(clamp(p / pinnedAt));
    // Mostly even, so the row keeps up with the finger, with a soft start and stop.
    const t = clamp((p - pinnedAt) / (DONE - pinnedAt));
    const travel = 0.65 * t + 0.35 * easeInOut(t);
    return `calc(${55 * (1 - arrive)}vw - ${reach * travel}px)`;
  });

  /* Sideways swipes on a phone scroll the page by the matching amount, so both directions of
     swiping move the same row. */
  const perPixel = reach > 0 && hold ? hold / reach : 1;
  /* A sideways swipe moves the row and nothing else, so it stops at either end of the stage. */
  const withinStage = (distance: number) => {
    const top = trackRef.current?.getBoundingClientRect().top ?? 0;
    return Math.min(top + (hold ?? 0), Math.max(top, distance));
  };
  const onPan = (event: PointerEvent, info: PanInfo) => {
    if (event.pointerType === "mouse") return;
    // The page scrolls smoothly by default, which would swallow steps this small.
    window.scrollBy({ top: withinStage(-info.delta.x * perPixel), behavior: "instant" });
  };
  const onPanEnd = (event: PointerEvent, info: PanInfo) => {
    if (event.pointerType === "mouse" || Math.abs(info.velocity.x) < 120) return;
    glideBy(withinStage(-info.velocity.x * 0.2 * perPixel));
  };

  return (
    <div
      ref={trackRef}
      className={`ideas ${moving ? "ideas--moving" : ""}`}
      style={moving && hold !== null ? { height: `calc(100svh + ${Math.round(hold)}px)` } : undefined}
    >
      <div className="ideas__stage">
        <div className="ideas__head">
          <h3>{t("stories.heading")}</h3>
          <p>{t("stories.hint")}</p>
        </div>
        <motion.ul
          ref={rowRef}
          className="ideas__row"
          style={moving ? { x: rowX } : undefined}
          onPan={moving && !wide ? onPan : undefined}
          onPanEnd={moving && !wide ? onPanEnd : undefined}
          /* A card reached with the Tab key may still be loose or off screen: go to the end. */
          onFocus={(event) => {
            if (moving && event.target.matches(":focus-visible")) trackRef.current?.scrollIntoView({ block: "end" });
          }}
        >
          {lifeStories.map((story, index) => (
            <Card
              key={story.id}
              story={story}
              index={index}
              progress={scrollYProgress}
              pinnedAt={pinnedAt}
              moving={moving}
              wide={wide}
              eager={near}
              onOpen={onOpen}
            />
          ))}
        </motion.ul>
      </div>
    </div>
  );
};

export default IdeaCards;
