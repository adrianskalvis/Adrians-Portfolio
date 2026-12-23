import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageTone } from "@/hooks/use-page-tone";
import { afterSheetCloses } from "@/lib/after-sheet";
import type { Tone } from "@/lib/page-tone";
import { glideTo } from "@/lib/smooth-scroll";
import AnimatedSection from "./AnimatedSection";
import IdeaCards from "./IdeaCards";
import { pick, type Copy } from "./stories/copy";
import type { LifeStory } from "./stories/lifeStories";
import LifeStorySheet from "./stories/LifeStorySheet";
import WrittenText from "./WrittenText";
import "./AboutStory.css";

/* Pale sky tint for the page while About is on screen (see src/lib/page-tone.ts). */
const ABOUT_TONE: Tone = { light: [205, 70, 96], dark: [214, 26, 14] };

const INTRO: Copy[] = [
  {
    en: "I'm super curious, and sometimes I just want to explore the whole world at once. When something catches my eye I want to know how it works, and sooner or later I end up trying to make my own version of it, whether that is a website, a game or a circuit board.",
    lv: "Esmu ļoti zinātkārs, un reizēm gribas izpētīt visu pasauli uzreiz. Ja kaut kas piesaista manu uzmanību, es gribu saprast, kā tas strādā, un agrāk vai vēlāk mēģinu uztaisīt pats savu versiju, vienalga, vai tā ir mājaslapa, spēle vai shēmas plate.",
    ru: "Я очень любопытный, и иногда мне хочется исследовать весь мир сразу. Если что-то меня цепляет, мне нужно понять, как это устроено, и рано или поздно я пробую сделать свою версию, будь то сайт, игра или печатная плата.",
  },
  {
    en: "Right now I'm studying to become a Programming Technician at VTDT, and in between I try pretty much anything that sounds interesting, which is where the stories below come from.",
    lv: "Šobrīd VTDT mācos par programmēšanas tehniķi, bet pa vidu izmēģinu gandrīz visu, kas izklausās interesanti, un tieši no turienes nāk tālākie stāsti.",
    ru: "Сейчас я учусь в VTDT на техника-программиста, а в остальное время пробую почти всё, что звучит интересно, и именно отсюда берутся истории ниже.",
  },
];

const AboutStory = () => {
  const { t, lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [story, setStory] = useState<LifeStory | null>(null);
  usePageTone(sectionRef, "about", ABOUT_TONE);

  return (
    <section id="about" ref={sectionRef} className="about relative z-10">
      <div className="about__intro">
        <AnimatedSection className="about__portrait">
          <img
            src="/adrian-portrait-560.jpg"
            alt={String(t("about.portraitAlt"))}
            width={560}
            height={560}
            loading="lazy"
            decoding="async"
          />
        </AnimatedSection>
        <AnimatedSection delay={0.08} className="about__text">
          <h2>{t("about.label")}</h2>
          {/* A new key per language, so switching writes the text again in the new one. */}
          <WrittenText key={lang} paragraphs={INTRO.map((paragraph) => pick(paragraph, lang))} />
        </AnimatedSection>
      </div>
      <IdeaCards onOpen={setStory} />
      <LifeStorySheet
        story={story}
        onOpen={setStory}
        onClose={() => setStory(null)}
        onFinish={() => {
          afterSheetCloses(() => glideTo("#projects"));
          setStory(null);
        }}
      />
    </section>
  );
};

export default AboutStory;
