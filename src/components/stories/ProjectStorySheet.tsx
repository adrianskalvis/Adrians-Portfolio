import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ImageViewer, { type ViewerImage } from "@/components/ImageViewer";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick } from "./copy";
import type { ProjectStory, StoryBlock } from "./projectStories";
import Sheet from "./Sheet";
import { Still, YouTubeFilm } from "./StoryMedia";

export type OpenProject = {
  title: string;
  video: string;
  poster: string;
  story: ProjectStory;
  link: { href: string; label: string };
};

type Props = { project: OpenProject | null; onClose: () => void };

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

/* A project's own page: its video on one side, the story behind it on the other. */
const ProjectSheet = ({ project, onClose }: { project: OpenProject; onClose: () => void }) => {
  const { lang } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [image, setImage] = useState<ViewerImage | null>(null);
  const { story } = project;

  // It opens from a tap, so playback with sound is allowed. A blocked play() leaves the
  // native controls visible, so the visitor can start it by hand.
  useEffect(() => {
    const player = videoRef.current;
    Promise.resolve(player?.play()).catch(() => undefined);
    return () => player?.pause();
  }, []);

  // Sound stops at once; the sheet itself fades out over 0.2 s.
  const close = () => {
    videoRef.current?.pause();
    onClose();
  };

  return (
    <Sheet label={project.title} className="project-page" onClose={close}>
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
          <Block key={index} block={block} onPhoto={setImage} />
        ))}
        <a className="hero-action hero-action--primary glass-edge" href={project.link.href} target="_blank" rel="noopener noreferrer">
          {project.link.label}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </article>
      <ImageViewer image={image} onClose={() => setImage(null)} />
    </Sheet>
  );
};

const ProjectStorySheet = ({ project, onClose }: Props) => (
  <AnimatePresence>
    {project && <ProjectSheet key={project.video} project={project} onClose={onClose} />}
  </AnimatePresence>
);

export default ProjectStorySheet;
