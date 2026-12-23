import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMediaQuery } from "@/hooks/use-media-query";
import { glideBy } from "@/lib/smooth-scroll";
import ExpandBadge from "./ExpandBadge";
import { REST, restCentre, restStart, rowIndex } from "./ideaRow";
import { pick } from "./stories/copy";
import { lifeStories, type LifeStory } from "./stories/lifeStories";
import "./IdeaCards.css";

/* The cards come in from the right as a loose pile and settle into an even row while the
   visitor scrolls. The stage stays in place only as long as that takes:
   - desktop: all four fit, so each card flies to its own place in the row
   - phones: one card fills the screen, so the row also travels left and rests on each card in
     turn; a sideways swipe moves it on by one card
   With reduced motion, or on a very low screen, there is no stage, only the finished row. */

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

const COUNT = lifeStories.length;

/* Scroll distance the stage stays pinned for: a share of the screen on desktop, a share of the
   distance the row travels on phones. */
const DESKTOP_HOLD = 0.95;
const PHONE_HOLD = 1.25;
/* Everything has arrived a little before the stage lets go, so the finished row can be seen. */
const DONE = 0.94;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 2;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

type CardProps = {
  story: LifeStory;
  index: number;
  progress: MotionValue<number>;
  /** The card in the middle of a phone screen, see ideaRow.ts. */
  middle: MotionValue<number>;
  /** Progress at which the stage has filled the screen and stays in place. */
  pinnedAt: number;
  moving: boolean;
  wide: boolean;
  /** Covers further right would otherwise load only once they are already on screen. */
  eager: boolean;
  onOpen: (story: LifeStory) => void;
};

const Card = ({ story, index, progress, middle, pinnedAt, moving, wide, eager, onOpen }: CardProps) => {
  const { t, lang } = useLanguage();
  const from = (wide ? DESKTOP : PHONE)[index];

  /* 1 while the card is still loose, 0 once it lies in the row. Cards settle one after the
     other: on desktop at an even pace, on phones as the travelling row brings them in. */
  const loose = useTransform(progress, (p) => {
    const length = wide ? 0.43 : 0.3;
    const end = wide ? 0.65 + index * 0.09 : pinnedAt + (DONE - pinnedAt) * restStart(index, COUNT);
    return 1 - easeInOut(clamp((p - end + length) / length));
  });
  /* Text on loose cards would overlap, and on phones the neighbours' text would be cut off by
     the edge of the screen. So text shows on settled cards, and on phones only in the middle. */
  const textOpacity = useTransform([loose, middle], ([v, m]: number[]) =>
    Math.min(clamp(1 - v * 2.5), wide ? 1 : clamp(1.6 - Math.abs(m - index) * 3.2)),
  );
  const [centred, setCentred] = useState(index === 0);
  useMotionValueEvent(middle, "change", (m) => setCentred(Math.abs(m - index) < 0.2));
  const x = useTransform(loose, (v) => `${v * from.x * 100}vw`);
  const y = useTransform(loose, (v) => `${v * from.y * 100}vh`);
  const rotate = useTransform(loose, (v) => v * from.turn);

  return (
    <motion.li style={moving ? { x, y, rotate, zIndex: COUNT - index } : undefined}>
      <button type="button" className={`story-card ${centred ? "is-centred" : ""}`} aria-haspopup="dialog" onClick={() => onOpen(story)}>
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
          <ExpandBadge label={String(t("stories.open"))} />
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
  /* A phone held sideways is too low for a stage with heading, picture and text. */
  const low = useMediaQuery("(max-height: 500px)");
  const moving = !(useReducedMotion() ?? false) && !low;
  const wide = useMediaQuery("(min-width: 1024px)");

  /* Phones: `start` brings the first card to the middle, `step` is one card further.
     Both: how long the stage stays pinned, and the progress at which that begins. */
  const [row, setRow] = useState({ start: 0, step: 0 });
  const [hold, setHold] = useState<number | null>(null);
  const [pinnedAt, setPinnedAt] = useState(0.5);
  const near = useInView(trackRef, { once: true, margin: "100% 0px" });
  useEffect(() => {
    const list = rowRef.current;
    if (!list || !moving) return;
    const measure = () => {
      // offsetLeft ignores the transforms, so loose cards do not disturb the measuring.
      const [first, second] = [...list.children] as HTMLElement[];
      const step = second.offsetLeft - first.offsetLeft;
      const screen = window.innerHeight;
      const pinned = wide ? screen * DESKTOP_HOLD : step * (COUNT - 1) * PHONE_HOLD;
      setRow({ start: list.clientWidth / 2 - (first.offsetLeft + first.offsetWidth / 2), step });
      setHold(pinned);
      setPinnedAt(screen / (screen + pinned));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [moving, wide]);

  /* 0 when the stage enters at the bottom of the screen, 1 when it is let go again. */
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end end"] });
  const middle = useTransform(scrollYProgress, (p) => rowIndex(clamp((p - pinnedAt) / (DONE - pinnedAt)), COUNT));
  const rowX = useTransform([scrollYProgress, middle], ([p, m]: number[]) => {
    if (wide) return "0px";
    // While the stage rises the row slides in from the centre; once pinned it goes card by card.
    const arrive = easeOut(clamp(p / pinnedAt));
    return `calc(${55 * (1 - arrive)}vw + ${row.start - m * row.step}px)`;
  });

  /* Brings one card to the middle by scrolling the page to the place where the row rests on it. */
  const toCard = (index: number) => {
    const track = trackRef.current;
    if (!track || hold === null) return;
    const pinnedFor = wide ? 1 : ((DONE - pinnedAt) / (1 - pinnedAt)) * restCentre(index, COUNT);
    glideBy(track.getBoundingClientRect().top + hold * pinnedFor);
  };

  /* A sideways swipe on a phone moves the row under the finger and then on to the next card.
     It scrolls the page to do so, which keeps both ways of moving in step. */
  const swipe = useRef({ card: 0, x: 0, y: 0 });
  const onPanStart = (event: PointerEvent) => {
    swipe.current = { card: Math.round(middle.get()), x: event.clientX, y: event.clientY };
  };
  const onPan = (event: PointerEvent, info: PanInfo) => {
    if (event.pointerType === "mouse" || !hold || !row.step) return;
    const top = trackRef.current?.getBoundingClientRect().top ?? 0;
    const wanted = (-info.delta.x * hold * (1 - REST)) / (row.step * (COUNT - 1));
    // The page scrolls smoothly by default, which would swallow steps this small.
    window.scrollBy({ top: Math.min(top + hold, Math.max(top, wanted)), behavior: "instant" });
  };
  const onPanEnd = (event: PointerEvent) => {
    // Measured on the screen: framer's own offset counts the page, which moved with the swipe.
    const x = event.clientX - swipe.current.x;
    const y = event.clientY - swipe.current.y;
    if (event.pointerType === "mouse" || Math.abs(x) < Math.abs(y)) return;
    const direction = Math.abs(x) < 30 ? 0 : -Math.sign(x);
    const next = Math.min(COUNT - 1, Math.max(0, swipe.current.card + direction));
    // Lenis stops every running glide when a finger lifts, and that event comes after this one.
    window.setTimeout(() => toCard(next), 40);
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
          <p>{t("stories.line")}</p>
        </div>
        <motion.ul
          ref={rowRef}
          className="ideas__row"
          style={moving ? { x: rowX } : undefined}
          onPanStart={moving && !wide ? onPanStart : undefined}
          onPan={moving && !wide ? onPan : undefined}
          onPanEnd={moving && !wide ? onPanEnd : undefined}
          /* A card reached with the Tab key may still be loose or off screen. */
          onFocus={(event) => {
            const card = event.target.closest("li");
            if (!moving || !card || !event.target.matches(":focus-visible")) return;
            toCard([...event.currentTarget.children].indexOf(card));
          }}
        >
          {lifeStories.map((story, index) => (
            <Card
              key={story.id}
              story={story}
              index={index}
              progress={scrollYProgress}
              middle={middle}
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
