import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick } from "./copy";
import type { StoryMedia as Media, StoryPhoto } from "./lifeStories";
import LoadedDie from "./LoadedDie";

type OpenPhoto = (photo: StoryPhoto) => void;

const Still = ({ photo, className }: { photo: StoryPhoto; className?: string }) => {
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
const Collage = ({ photos, onOpen }: { photos: StoryPhoto[]; onOpen: OpenPhoto }) => {
  const tableRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const [top, setTop] = useState<string | null>(null);

  return (
    <div ref={tableRef} className="collage">
      {photos.map((photo) => (
        <motion.button
          key={photo.src}
          type="button"
          className="collage__print"
          style={{ zIndex: top === photo.src ? 2 : 1 }}
          aria-haspopup="dialog"
          drag
          dragConstraints={tableRef}
          dragElastic={0.12}
          whileDrag={{ scale: 1.05 }}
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

const YouTubeFilm = ({ id, still, title }: { id: string; still: StoryPhoto; title: string }) => {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        className="story-media__embed"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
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

const StoryMedia = ({ media, title, onOpen }: { media: Media; title: string; onOpen: OpenPhoto }) => {
  switch (media.kind) {
    case "collage":
      return <Collage photos={media.photos} onOpen={onOpen} />;
    case "youtube":
      return <YouTubeFilm id={media.id} still={media.still} title={title} />;
    case "film":
      return (
        <div className="story-film">
          {media.clip ? (
            <video src={media.clip} poster={media.still.src} autoPlay muted loop playsInline aria-hidden="true" />
          ) : (
            <Still photo={media.still} className="story-film__still" />
          )}
        </div>
      );
    case "die":
      return (
        <div className="story-die">
          <Still photo={media.photo} />
          <LoadedDie />
        </div>
      );
    case "photo":
      return (
        <button type="button" className={`story-media__photo ${media.whole ? "story-media__photo--whole" : ""}`} onClick={() => onOpen(media.photo)} aria-haspopup="dialog">
          <Still photo={media.photo} />
        </button>
      );
  }
};

export default StoryMedia;
