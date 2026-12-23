import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type Props = {
  count: number;
  index: number;
  onPrevious: () => void;
  onNext: () => void;
  /** Names what the next button leads to. Without it the button is a plain arrow. */
  nextLabel?: string;
  /** The next button leaves the sheet and carries on down the page. */
  leaves?: boolean;
  /** Arrow keys belong to whatever is open on top, a photo for example. */
  paused?: boolean;
};

/* Back, dots and next, the same under every story. The arrow keys do the same as the buttons. */
const SheetNav = ({ count, index, onPrevious, onNext, nextLabel, leaves = false, paused = false }: Props) => {
  const { t } = useLanguage();
  const actions = useRef({ onPrevious, onNext });
  actions.current = { onPrevious, onNext };

  useEffect(() => {
    if (paused) return;
    const onKey = (event: KeyboardEvent) => {
      // In a video the arrow keys move through the film.
      if (event.target instanceof HTMLVideoElement) return;
      if (event.key === "ArrowLeft" && index > 0) actions.current.onPrevious();
      if (event.key === "ArrowRight" && !leaves) actions.current.onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paused, index, leaves]);

  const Icon = leaves ? ArrowDown : ArrowRight;
  return (
    <footer className="life-nav">
      <button
        type="button"
        className="life-nav__arrow glass-icon-button glass-edge"
        onClick={onPrevious}
        disabled={index === 0}
        aria-label={String(t("stories.previous"))}
      >
        <ArrowLeft size={18} aria-hidden="true" />
      </button>
      <p className="life-nav__dots" aria-label={`${index + 1} / ${count}`}>
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={i === index ? "is-active" : undefined} />
        ))}
      </p>
      {nextLabel ? (
        <button type="button" className="life-nav__story hero-action glass-edge" onClick={onNext}>
          {nextLabel}
          <Icon size={16} aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          className="life-nav__arrow glass-icon-button glass-edge"
          onClick={onNext}
          aria-label={String(t("stories.next"))}
        >
          <Icon size={18} aria-hidden="true" />
        </button>
      )}
    </footer>
  );
};

export default SheetNav;
