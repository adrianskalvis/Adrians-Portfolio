import { AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import ImageViewer, { type ViewerImage } from "@/components/ImageViewer";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, type StoryPhoto } from "./copy";
import { lifeStories, type Film, type LifeStory, type StoryPage } from "./lifeStories";
import Sheet from "./Sheet";
import SheetNav from "./SheetNav";
import StoryMedia, { Still, YouTubeFilm } from "./StoryMedia";

type Props = {
  story: LifeStory | null;
  onOpen: (story: LifeStory) => void;
  onClose: () => void;
  /** After the last story: close it and carry on with the rest of the site. */
  onFinish: () => void;
};

type PageProps = { page: StoryPage; active: boolean; onPhoto: (photo: StoryPhoto) => void };

/* One page of a story. When the text is longer than the screen, its end fades out and an arrow
   says that there is more, so no line is ever cut in half. */
const PageFrame = ({ className, style, children }: { className: string; style?: CSSProperties; children: ReactNode }) => {
  const { t } = useLanguage();
  const pageRef = useRef<HTMLElement>(null);
  const [more, setMore] = useState(false);

  /* Phones scroll the whole page, wide screens only the text column. */
  const scroller = () => {
    const page = pageRef.current;
    if (!page) return null;
    const text = page.querySelector<HTMLElement>(".life-page__text");
    return text && text.scrollHeight > text.clientHeight + 1 ? text : page;
  };

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const check = () => {
      const el = scroller();
      setMore(el !== null && el.scrollHeight - el.clientHeight - el.scrollTop > 20);
    };
    check();
    page.addEventListener("scroll", check, { passive: true, capture: true });
    const observer = new ResizeObserver(check);
    observer.observe(page);
    page.querySelectorAll(".life-page__text > *").forEach((node) => observer.observe(node));
    return () => {
      page.removeEventListener("scroll", check, { capture: true });
      observer.disconnect();
    };
  }, []);

  return (
    <div className={`life-frame ${more ? "has-more" : ""}`}>
      <article ref={pageRef} className={`life-page ${className}`} style={style}>
        {children}
      </article>
      {more && (
        <button
          type="button"
          className="life-more glass-icon-button"
          aria-label={String(t("stories.readOn"))}
          onClick={() => scroller()?.scrollBy({ top: 260, behavior: "smooth" })}
        >
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

/* One screen and a list of years. Choosing a year changes both the film and the text. */
const FilmsPage = ({ page, films, active }: { page: StoryPage; films: Film[]; active: boolean }) => {
  const { lang } = useLanguage();
  const [film, setFilm] = useState(films[0]);
  return (
    <PageFrame className="life-page--films">
      <div className="life-page__media">
        <YouTubeFilm key={film.id} id={film.id} still={film.still} title={`${film.name}, ${film.year}`} active={active} />
      </div>
      <div className="life-page__text">
        <p className="story-eyebrow">{pick(page.eyebrow, lang)}</p>
        <h2 className="story-title">{pick(page.title, lang)}</h2>
        <div className="film-years">
          {films.map((item) => (
            <button
              key={item.id}
              type="button"
              className="film-year"
              aria-pressed={item.id === film.id}
              onClick={() => setFilm(item)}
            >
              <Still photo={item.still} />
              <span>{item.year}</span>
            </button>
          ))}
        </div>
        <div className="film-story" aria-live="polite">
          <h3>{film.name}</h3>
          <p className="story-body">{pick(film.body, lang)}</p>
        </div>
      </div>
    </PageFrame>
  );
};

const Page = ({ page, active, onPhoto }: PageProps) => {
  const { lang } = useLanguage();
  const { media } = page;
  if (media.kind === "films") return <FilmsPage page={page} films={media.films} active={active} />;

  /* Phones and the wide layout show a picture in its own shape, so nothing is cut off. */
  const picture = media.kind === "photo" ? media.photo : media.kind === "youtube" ? null : undefined;
  const shape = picture ? `${picture.width} / ${picture.height}` : picture === null ? "16 / 9" : undefined;

  return (
    <PageFrame className={`life-page--${page.layout}`} style={{ "--shape": shape } as CSSProperties}>
      <div className={`life-page__media life-page__media--${media.kind}`}>
        <StoryMedia media={media} title={pick(page.title, lang)} active={active} onOpen={onPhoto} />
      </div>
      <div className="life-page__text">
        <p className="story-eyebrow">{pick(page.eyebrow, lang)}</p>
        <h2 className="story-title">{pick(page.title, lang)}</h2>
        {page.body && <p className="story-body">{pick(page.body, lang)}</p>}
        {page.results && (
          <div className="story-results">
            <h3>{pick(page.results.heading, lang)}</h3>
            <ol>
              {page.results.rows.map((row) => (
                <li key={row.team} className={row.ours ? "is-ours" : undefined}>
                  <strong>{row.team}</strong>
                  <span>{pick(row.school, lang)}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        {page.link && (
          <a className="story-link" href={page.link.href} target="_blank" rel="noopener noreferrer">
            {pick(page.link.label, lang)}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
        {page.credit && <p className="story-credit">{pick(page.credit, lang)}</p>}
      </div>
    </PageFrame>
  );
};

type PagesProps = { story: LifeStory; onOpen: (story: LifeStory) => void; onFinish: () => void };

/* The pages of one story, side by side. Swipe, arrow keys and buttons all turn them.
   After the last page the button leads into the next story, and after the last story it leads
   on to the projects, so nobody ends up going round in circles. */
const Pages = ({ story, onOpen, onFinish }: PagesProps) => {
  const { t, lang } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [image, setImage] = useState<ViewerImage | null>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const last = story.pages.length - 1;
  const nextStory: LifeStory | undefined = lifeStories[lifeStories.indexOf(story) + 1];

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track || index < 0 || index > last) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const onNext = () => {
    if (page < last) goTo(page + 1);
    else if (nextStory) onOpen(nextStory);
    else onFinish();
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

  const nextLabel = page < last ? undefined : nextStory ? pick(nextStory.name, lang) : String(t("stories.toProjects"));

  return (
    <>
      <div
        ref={trackRef}
        className="life-pages"
        onScroll={(event) => {
          if (event.target !== event.currentTarget) return;
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (clientWidth) setPage(Math.round(scrollLeft / clientWidth));
        }}
      >
        {story.pages.map((item, index) => (
          <Page
            key={item.id}
            page={item}
            active={index === page}
            onPhoto={(photo) => setImage({ src: photo.src, alt: pick(photo.alt, lang) })}
          />
        ))}
      </div>
      <SheetNav
        count={story.pages.length}
        index={page}
        onPrevious={() => goTo(page - 1)}
        onNext={onNext}
        nextLabel={nextLabel}
        leaves={page === last && !nextStory}
        paused={image !== null}
      />
      <ImageViewer image={image} onClose={() => setImage(null)} />
    </>
  );
};

const LifeStorySheet = ({ story, onOpen, onClose, onFinish }: Props) => {
  const { lang } = useLanguage();
  return (
    <AnimatePresence>
      {story && (
        <Sheet key="life-story" label={pick(story.name, lang)} className="life-story" onClose={onClose}>
          <Pages key={story.id} story={story} onOpen={onOpen} onFinish={onFinish} />
        </Sheet>
      )}
    </AnimatePresence>
  );
};

export default LifeStorySheet;
