import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInViewPlayback } from "@/hooks/use-in-view-playback";
import { pick, type StoryPhoto } from "./copy";
import type { StoryMedia as Media } from "./lifeStories";

type OpenPhoto = (photo: StoryPhoto) => void;

export const Still = ({ photo, className }: { photo: StoryPhoto; className?: string }) => {
  const { lang } = useLanguage();
  return (
    <img
      className={className}
      src={photo.src}
      alt={pick(photo.alt, lang)}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
};

/* Loose prints on a table: drag one to move it, tap it to open it. A swipe that starts on the
   text below still turns the page. */
const Collage = ({ photos, onOpen, className = "" }: { photos: StoryPhoto[]; onOpen: OpenPhoto; className?: string }) => {
  const tableRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const [top, setTop] = useState<string | null>(null);

  return (
    <div ref={tableRef} className={`collage collage--${photos.length} ${className}`}>
      {photos.map((photo) => (
        <motion.button
          key={photo.src}
          type="button"
          className="collage__print"
          style={{ zIndex: top === photo.src ? 9 : undefined }}
          aria-haspopup="dialog"
          drag
          dragConstraints={tableRef}
          dragElastic={0.12}
          whileDrag={{ scale: 1.04 }}
          onPointerDown={() => {
            dragged.current = false;
            setTop(photo.src);
          }}
          onDragStart={() => {
            dragged.current = true;
          }}
          onClick={() => {
            if (!dragged.current) onOpen(photo);
          }}
        >
          <Still photo={photo} />
        </motion.button>
      ))}
    </div>
  );
};

export const YouTubeFilm = ({ id, still, title }: { id: string; still: StoryPhoto; title: string }) => {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        className="story-media__embed"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="story-media__play" onClick={() => setPlaying(true)}>
      <Still photo={still} />
      <span className="story-media__play-badge glass-icon-button">
        <Play size={16} aria-hidden="true" />
        {t("stories.playFilm")}
      </span>
    </button>
  );
};

/* The still stays underneath, so there is a picture before the film starts and when it may
   not play at all (reduced motion, Low Power Mode). */
const Clip = ({ src, still }: { src: string; still: StoryPhoto }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const playing = useInViewPlayback(videoRef, src, !reduceMotion);
  return (
    <div className={`story-clip${playing ? " is-playing" : ""}`}>
      <Still photo={still} />
      <video ref={videoRef} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    </div>
  );
};

/* `films` is not here: the picker changes the text of its page as well, see FilmsPage. */
const StoryMedia = ({ media, title, onOpen }: { media: Exclude<Media, { kind: "films" }>; title: string; onOpen: OpenPhoto }) => {
  switch (media.kind) {
    case "collage":
      return <Collage photos={media.photos} onOpen={onOpen} />;
    case "pair":
      return <Collage photos={media.photos} onOpen={onOpen} className="collage--pair" />;
    case "youtube":
      return <YouTubeFilm id={media.id} still={media.still} title={title} />;
    case "clip":
      return <Clip src={media.src} still={media.still} />;
    case "photo":
      return (
        <button
          type="button"
          className={`story-media__photo ${media.whole ? "story-media__photo--whole" : ""}`}
          onClick={() => onOpen(media.photo)}
          aria-haspopup="dialog"
        >
          <Still photo={media.photo} />
        </button>
      );
  }
};

export default StoryMedia;
