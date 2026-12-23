import { AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ImageViewer, { type ViewerImage } from "@/components/ImageViewer";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick } from "./copy";
import { lifeStories, type LifeStory } from "./lifeStories";
import Sheet from "./Sheet";
import StoryMedia from "./StoryMedia";

type Props = {
  story: LifeStory | null;
  onOpen: (story: LifeStory) => void;
  onClose: () => void;
};

/* The pages of one story, side by side. Swipe, arrow keys, dots and buttons all turn them.
   After the last page the button leads into the next story, so the stories form one chain. */
const Pages = ({ story, onOpen }: { story: LifeStory; onOpen: (story: LifeStory) => void }) => {
  const { t, lang } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [image, setImage] = useState<ViewerImage | null>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const last = story.pages.length - 1;
  const nextStory = lifeStories[(lifeStories.indexOf(story) + 1) % lifeStories.length];

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track || index < 0 || index > last) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  };

  // Rotating a phone changes the page width, so line the current page up again.
  const pageRef = useRef(page);
  pageRef.current = page;
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      track.scrollLeft = pageRef.current * track.clientWidth;
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (image) return;
      if (event.key === "ArrowRight") goTo(pageRef.current + 1);
      if (event.key === "ArrowLeft") goTo(pageRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div
        ref={trackRef}
        className="life-pages"
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (clientWidth) setPage(Math.round(scrollLeft / clientWidth));
        }}
      >
        {story.pages.map((item) => (
          <article key={item.id} className="life-page">
            <div className={`life-page__media life-page__media--${item.media.kind}`}>
              <StoryMedia
                media={item.media}
                title={pick(item.title, lang)}
                onOpen={(photo) => setImage({ src: photo.src, alt: pick(photo.alt, lang) })}
              />
            </div>
            <div className="life-page__text">
              <p className="story-eyebrow">{pick(item.eyebrow, lang)}</p>
              <h2 className="story-title">{pick(item.title, lang)}</h2>
              <p className="story-body">{pick(item.body, lang)}</p>
              {item.quote && <blockquote className="story-quote">{pick(item.quote, lang)}</blockquote>}
              {item.link && (
                <a className="story-link" href={item.link.href} target="_blank" rel="noopener noreferrer">
                  {pick(item.link.label, lang)}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <footer className="life-nav">
        <button
          type="button"
          className="life-nav__arrow glass-icon-button glass-edge"
          onClick={() => goTo(page - 1)}
          disabled={page === 0}
          aria-label={String(t("stories.previous"))}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <p className="life-nav__dots" aria-label={`${page + 1} / ${last + 1}`}>
          {story.pages.map((item, index) => (
            <span key={item.id} className={index === page ? "is-active" : undefined} />
          ))}
        </p>
        {page < last ? (
          <button
            type="button"
            className="life-nav__arrow glass-icon-button glass-edge"
            onClick={() => goTo(page + 1)}
            aria-label={String(t("stories.next"))}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="life-nav__story hero-action glass-edge" onClick={() => onOpen(nextStory)}>
            {pick(nextStory.name, lang)}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </footer>
      <ImageViewer image={image} onClose={() => setImage(null)} />
    </>
  );
};

const LifeStorySheet = ({ story, onOpen, onClose }: Props) => {
  const { lang } = useLanguage();
  return (
    <AnimatePresence>
      {story && (
        <Sheet key="life-story" label={pick(story.name, lang)} className="life-story" onClose={onClose}>
          <Pages key={story.id} story={story} onOpen={onOpen} />
        </Sheet>
      )}
    </AnimatePresence>
  );
};

export default LifeStorySheet;
