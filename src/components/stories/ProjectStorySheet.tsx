import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick } from "./copy";
import type { ProjectStory } from "./projectStories";
import Sheet from "./Sheet";

export type OpenProject = {
  title: string;
  video: string;
  poster: string;
  story: ProjectStory;
  link: { href: string; label: string };
};

type Props = { project: OpenProject | null; onClose: () => void };

/* A project's own page: the ad on one side, the story behind it on the other. */
const ProjectSheet = ({ project, onClose }: { project: OpenProject; onClose: () => void }) => {
  const { lang } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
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
        <video
          ref={videoRef}
          src={project.video}
          poster={project.poster}
          controls
          playsInline
          preload="auto"
          aria-label={project.title}
        />
      </div>
      <article className="project-page__story" tabIndex={0}>
        <p className="story-eyebrow">{project.title}</p>
        <h2 className="story-title">{pick(story.headline, lang)}</h2>
        {story.parts.map((part) => (
          <section key={part.heading.en} className="project-page__part">
            <h3>{pick(part.heading, lang)}</h3>
            <p>{pick(part.body, lang)}</p>
            {part.link && (
              <a className="story-link" href={part.link.href} target="_blank" rel="noopener noreferrer">
                {pick(part.link.label, lang)}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </section>
        ))}
        <blockquote className="story-quote">{pick(story.quote, lang)}</blockquote>
        <a className="hero-action hero-action--primary glass-edge" href={project.link.href} target="_blank" rel="noopener noreferrer">
          {project.link.label}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </article>
    </Sheet>
  );
};

const ProjectStorySheet = ({ project, onClose }: Props) => (
  <AnimatePresence>
    {project && <ProjectSheet key={project.video} project={project} onClose={onClose} />}
  </AnimatePresence>
);

export default ProjectStorySheet;
