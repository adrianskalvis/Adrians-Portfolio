import type { Lang } from "@/contexts/LanguageContext";

/* Every story text exists in all three languages; the type makes a missing one a build error. */
export type Copy = Record<Lang, string>;

export const pick = (copy: Copy, lang: Lang) => copy[lang];

/** A link that belongs to a part of a story, for example the game that inspired another. */
export type StoryLink = { href: string; label: Copy };

export type StoryPhoto = { src: string; width: number; height: number; alt: Copy };

export const storyPhoto = (name: string, width: number, height: number, alt: Copy): StoryPhoto => ({
  src: `/stories/${name}.webp`,
  width,
  height,
  alt,
});
