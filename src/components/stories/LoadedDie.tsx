import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/* Pip positions on a 3 by 3 grid, by face value. */
const PIPS: Record<number, number[]> = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

/* The dots are wrong on purpose, like on the real model: 6 on the front, 1 on top of it. */
const FACES = [
  { side: "front", value: 6 },
  { side: "top", value: 1 },
  { side: "right", value: 2 },
  { side: "back", value: 3 },
  { side: "left", value: 5 },
  { side: "bottom", value: 4 },
];

/* A die that always lands on six. Each roll adds whole turns, so it ends where it began. */
const LoadedDie = () => {
  const { t } = useLanguage();
  const [rolls, setRolls] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;
  const turns = reduceMotion ? 0 : rolls * 360;

  return (
    <button type="button" className="loaded-die" onClick={() => setRolls((n) => n + 1)}>
      <span className="loaded-die__scene" aria-hidden="true">
        <span
          className="loaded-die__cube"
          style={{ transform: `rotateX(${-24 + turns * 2}deg) rotateY(${-32 + turns * 3}deg)` }}
        >
          {FACES.map(({ side, value }) => (
            <span key={side} className={`loaded-die__face loaded-die__face--${side}`}>
              {PIPS[value].map((cell) => (
                <span key={cell} style={{ gridArea: `${Math.ceil(cell / 3)} / ${((cell - 1) % 3) + 1}` }} />
              ))}
            </span>
          ))}
        </span>
      </span>
      <span className="loaded-die__hint" aria-live="polite">
        {rolls === 0 ? t("stories.roll") : `${t("stories.rolledSix")} ${rolls > 1 ? `× ${rolls}` : ""}`}
      </span>
    </button>
  );
};

export default LoadedDie;
