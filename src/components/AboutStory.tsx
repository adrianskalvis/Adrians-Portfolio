import { Maximize2 } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { usePageTone } from "@/hooks/use-page-tone";
import type { Tone } from "@/lib/page-tone";
import AnimatedSection from "./AnimatedSection";
import { pick } from "./stories/copy";
import { lifeStories, type LifeStory } from "./stories/lifeStories";
import LifeStorySheet from "./stories/LifeStorySheet";
import "./AboutStory.css";

/* Pale sky tint for the page while About is on screen (see src/lib/page-tone.ts). */
const ABOUT_TONE: Tone = { light: [205, 70, 96], dark: [214, 26, 14] };

const NUMERALS = ["I", "II", "III", "IV"];

type StoryId = LifeStory["id"];

/* The introduction. The words that name a story open it, so the text and the photos below
   lead to the same places. */
const Intro = ({ lang, link }: { lang: Lang; link: (id: StoryId, words: string) => ReactNode }) => {
  if (lang === "lv") {
    return (
      <>
        <p>Es mācos par programmēšanas tehniķi VTDT. Visvairāk man patīk idejas pārvērst īstās lietās.</p>
        <p>
          Šoruden biju {link("cyprus", "Kiprā")}. Pirms tam bija {link("solar", "saules auto")},{" "}
          {link("club", "sumo roboti")} un {link("die", "spēļu kauliņš ar punktiem nepareizajās vietās")}.
        </p>
      </>
    );
  }
  if (lang === "ru") {
    return (
      <>
        <p>Я учусь на техника-программиста в VTDT. Больше всего мне нравится делать идеи настоящими.</p>
        <p>
          Этой осенью я был на {link("cyprus", "Кипре")}. До этого были {link("solar", "солнечные машины")},{" "}
          {link("club", "роботы-сумоисты")} и {link("die", "игральный кубик с точками не на своих местах")}.
        </p>
      </>
    );
  }
  return (
    <>
      <p>I'm studying to become a Programming Technician at VTDT. What I enjoy most is making ideas real.</p>
      <p>
        This autumn took me to {link("cyprus", "Cyprus")}. Before that came {link("solar", "solar cars")},{" "}
        {link("club", "sumo robots")} and {link("die", "a die with its dots in the wrong places")}.
      </p>
    </>
  );
};

const AboutStory = () => {
  const { t, lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [story, setStory] = useState<LifeStory | null>(null);
  usePageTone(sectionRef, "about", ABOUT_TONE);

  const openStory = (id: StoryId) => setStory(lifeStories.find((item) => item.id === id) ?? null);

  /* A span and not a button: browsers lay a button out as one block, which breaks the line
     before it and strands the full stop after it. */
  const link = (id: StoryId, words: string) => (
    <span
      role="button"
      tabIndex={0}
      className="about-word"
      aria-haspopup="dialog"
      onClick={() => openStory(id)}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        openStory(id);
      }}
    >
      {words}
    </span>
  );

  return (
    <section id="about" ref={sectionRef} className="about section-padding relative z-10">
      <div className="max-w-7xl mx-auto px-0 md:px-12">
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
            <Intro lang={lang} link={link} />
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <div className="about__stories-head">
            <h3>{t("stories.heading")}</h3>
            <p>{t("stories.hint")}</p>
          </div>
        </AnimatedSection>
      </div>

      {/* A native sideways rail on phones and a row of four on desktop. It never holds the page. */}
      <ul className="about__rail">
        {lifeStories.map((item, index) => (
          <li key={item.id}>
            <button type="button" className="story-card" aria-haspopup="dialog" onClick={() => setStory(item)}>
              <span className="story-card__frame">
                <img
                  src={item.cover.src}
                  alt=""
                  width={item.cover.width}
                  height={item.cover.height}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <span className="story-card__expand glass-icon-button" aria-hidden="true">
                  <Maximize2 />
                </span>
              </span>
              <span className="story-card__name">
                <span className="story-card__numeral">{NUMERALS[index]}</span>
                {pick(item.name, lang)}
              </span>
              <span className="story-card__teaser">{pick(item.teaser, lang)}</span>
            </button>
          </li>
        ))}
      </ul>
      <LifeStorySheet story={story} onOpen={setStory} onClose={() => setStory(null)} />
    </section>
  );
};

export default AboutStory;
