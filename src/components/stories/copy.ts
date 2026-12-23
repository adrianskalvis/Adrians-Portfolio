import type { Lang } from "@/contexts/LanguageContext";

/* English is the source text for stories. Latvian and Russian fall back to English
   until their wording is final. */
export type Copy = { en: string; lv?: string; ru?: string };

export const pick = (copy: Copy, lang: Lang) => copy[lang] ?? copy.en;

/** A link that belongs to a part of a story, for example the game that inspired another. */
export type StoryLink = { href: string; label: Copy };
