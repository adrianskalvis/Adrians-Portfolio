import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInViewPlayback } from "@/hooks/use-in-view-playback";
import { takeTheScreen } from "@/lib/one-film";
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

const PLAYER = "https://www.youtube-nocookie.com";

type FilmProps = {
  id: string;
  still: StoryPhoto;
  title: string;
  /** False once its page has been turned away, which stops the film. */
  active?: boolean;
};

/* A film from YouTube behind one of our own pictures. Nothing is requested before the press.
   The picture stays until the first frame plays, so there is no black flash and no second
   play button, and it comes back when the film ends. */
export const YouTubeFilm = ({ id, still, title, active = true }: FilmProps) => {
  const { t } = useLanguage();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "playing">("idle");
  const started = state !== "idle";

  useEffect(() => {
    if (!active) setState("idle");
  }, [active]);

  useEffect(() => (started ? takeTheScreen(() => setState("idle")) : undefined), [started]);

  useEffect(() => {
    if (!started) return;
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow || typeof event.data !== "string") return;
      let playerState: unknown;
      try {
        const message = JSON.parse(event.data);
        playerState = message.event === "onStateChange" ? message.info : message.info?.playerState;
      } catch {
        return;
      }
      if (playerState === 1) setState("playing");
      if (playerState === 0) setState("idle");
    };
    window.addEventListener("message", onMessage);
    // Some phones refuse to start a film with sound by themselves. Then YouTube's own play
    // button has to be reachable, so the picture goes away after a moment in any case.
    const reveal = window.setTimeout(() => setState((now) => (now === "loading" ? "playing" : now)), 3500);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(reveal);
    };
  }, [started]);

  const send = (message: object) => frameRef.current?.contentWindow?.postMessage(JSON.stringify(message), PLAYER);

  return (
    <div className={`film-frame is-${state}`}>
      {started && (
        <iframe
          ref={frameRef}
          className="story-media__embed"
          src={`${PLAYER}/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          onLoad={() => {
            send({ event: "listening", id });
            send({ event: "command", func: "playVideo", args: [] });
          }}
        />
      )}
      <button type="button" className="story-media__play" onClick={() => setState("loading")} disabled={started}>
        <Still photo={still} />
        <span className="story-media__play-badge glass-icon-button">
          <Play size={16} aria-hidden="true" />
          {t("stories.playFilm")}
        </span>
      </button>
    </div>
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
type Props = { media: Exclude<Media, { kind: "films" }>; title: string; active: boolean; onOpen: OpenPhoto };

const StoryMedia = ({ media, title, active, onOpen }: Props) => {
  switch (media.kind) {
    case "collage":
      return <Collage photos={media.photos} onOpen={onOpen} />;
    case "pair":
      return <Collage photos={media.photos} onOpen={onOpen} className="collage--pair" />;
    case "youtube":
      return <YouTubeFilm id={media.id} still={media.still} title={title} active={active} />;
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
