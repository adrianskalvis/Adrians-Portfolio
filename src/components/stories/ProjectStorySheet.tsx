import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ImageViewer, { type ViewerImage } from "@/components/ImageViewer";
import { useLanguage } from "@/contexts/LanguageContext";
import { takeTheScreen } from "@/lib/one-film";
import { pick } from "./copy";
import type { ProjectStory, StoryBlock } from "./projectStories";
import Sheet from "./Sheet";
import SheetNav from "./SheetNav";
import { Still, YouTubeFilm } from "./StoryMedia";

export type OpenProject = {
  title: string;
  video: string;
  poster: string;
  story: ProjectStory;
  link: { href: string; label: string };
};

type Props = {
  projects: OpenProject[];
  /** The open project, or null while none is. */
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
  /** After the last project: close it and carry on with the rest of the site. */
  onFinish: () => void;
};

const Block = ({ block, onPhoto }: { block: StoryBlock; onPhoto: (image: ViewerImage) => void }) => {
  const { lang } = useLanguage();
  if ("text" in block) return <p className="story-body">{pick(block.text, lang)}</p>;
  if ("quote" in block) return <blockquote className="story-quote">{pick(block.quote, lang)}</blockquote>;
  if ("link" in block) {
    return (
      <a className="story-link" href={block.link.href} target="_blank" rel="noopener noreferrer">
        {pick(block.link.label, lang)}
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    );
  }
  return (
    <figure className="story-strip">
      <div className={`story-strip__row ${block.photos.length === 1 ? "story-strip__row--single" : ""}`}>
        {block.photos.map((photo) => (
          <button
            key={photo.src}
            type="button"
            aria-haspopup="dialog"
            onClick={() => onPhoto({ src: photo.src, alt: pick(photo.alt, lang) })}
          >
            <Still photo={photo} />
          </button>
        ))}
      </div>
      <figcaption>{pick(block.caption, lang)}</figcaption>
    </figure>
  );
};

/* One project: its video on one side, the story behind it on the other. */
const ProjectPage = ({ project, onPhoto }: { project: OpenProject; onPhoto: (image: ViewerImage) => void }) => {
  const { lang } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { story } = project;

  // It opens from a tap, so playback with sound is allowed. A blocked play() leaves the
  // native controls visible, so the visitor can start it by hand.
  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;
    const release = takeTheScreen(() => player.pause());
    Promise.resolve(player.play()).catch(() => undefined);
    return () => {
      player.pause();
      release();
    };
  }, []);

  return (
    <motion.div
      className="project-page__body"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <div className="project-page__video">
        {story.short ? (
          <div className="project-page__short">
            <YouTubeFilm id={story.short.id} still={story.short.still} title={project.title} />
          </div>
        ) : (
          <video
            ref={videoRef}
            src={project.video}
            poster={project.poster}
            controls
            playsInline
            preload="auto"
            aria-label={project.title}
          />
        )}
      </div>
      <article className="project-page__story" tabIndex={0}>
        <p className="story-eyebrow">{project.title}</p>
        <h2 className="story-title">{pick(story.headline, lang)}</h2>
        {story.blocks.map((block, index) => (
          <Block key={index} block={block} onPhoto={onPhoto} />
        ))}
        <a className="hero-action hero-action--primary glass-edge" href={project.link.href} target="_blank" rel="noopener noreferrer">
          {project.link.label}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </article>
    </motion.div>
  );
};

const ProjectStorySheet = ({ projects, index, onIndex, onClose, onFinish }: Props) => {
  const { t } = useLanguage();
  const [image, setImage] = useState<ViewerImage | null>(null);
  /* The last project shown stays on screen while the sheet fades out. */
  const shown = useRef(0);
  if (index !== null) shown.current = index;
  const project = projects[shown.current];
  const next: OpenProject | undefined = projects[shown.current + 1];

  // Sound stops at once; the sheet itself fades out over 0.2 s.
  const silence = () => document.querySelector<HTMLVideoElement>(".project-page video")?.pause();

  return (
    <AnimatePresence>
      {index !== null && (
        <Sheet
          key="project"
          label={project.title}
          className="project-page"
          onClose={() => {
            silence();
            onClose();
          }}
        >
          <ProjectPage key={project.title} project={project} onPhoto={setImage} />
          <SheetNav
            count={projects.length}
            index={index}
            onPrevious={() => onIndex(index - 1)}
            onNext={() => {
              if (next) onIndex(index + 1);
              else {
                silence();
                onFinish();
              }
            }}
            nextLabel={next ? next.title : String(t("stories.toSkills"))}
            leaves={!next}
            paused={image !== null}
          />
          <ImageViewer image={image} onClose={() => setImage(null)} />
        </Sheet>
      )}
    </AnimatePresence>
  );
};

export default ProjectStorySheet;
