import type { Copy, StoryLink } from "./copy";

export type StoryPhoto = { src: string; width: number; height: number; alt: Copy };

export type StoryMedia =
  /** `whole` shows the full picture instead of filling the frame, for wide drawings. */
  | { kind: "photo"; photo: StoryPhoto; whole?: boolean }
  /** The opening shot. Plays `clip` muted when there is one, otherwise the still drifts slowly. */
  | { kind: "film"; still: StoryPhoto; clip?: string }
  | { kind: "collage"; photos: StoryPhoto[] }
  /** Nothing loads from YouTube until the visitor presses play. */
  | { kind: "youtube"; id: string; still: StoryPhoto }
  | { kind: "die"; photo: StoryPhoto };

export type StoryPage = {
  id: string;
  eyebrow: Copy;
  title: Copy;
  body: Copy;
  quote?: Copy;
  link?: StoryLink;
  media: StoryMedia;
};

export type LifeStory = {
  id: "cyprus" | "solar" | "club" | "die";
  name: Copy;
  teaser: Copy;
  cover: StoryPhoto;
  pages: StoryPage[];
};

const photo = (name: string, en: string, width = 1050, height = 1400): StoryPhoto => ({
  src: `/stories/${name}.webp`,
  width,
  height,
  alt: { en },
});

const flight: StoryPhoto = {
  src: "/cyprus-flight.jpg",
  width: 1080,
  height: 1350,
  alt: {
    en: "The Cyprus coast seen from a plane window, with the wing in front and clouds over the mountains",
    lv: "Kipras krasts no lidmašīnas loga ar spārnu priekšplānā un mākoņiem virs kalniem",
    ru: "Побережье Кипра из окна самолёта, на переднем плане крыло, над горами облака",
  },
};

const solarCars = photo("solar-cars", "Four small solar cars on a cutting mat, one of them marked Vāģi II");
const sumo = photo("club-sumo", "Two LEGO sumo robots being set down inside a black ring");
const dieRender = photo("die-render", "A white 3D die with the 1 on top and the 6 right beside it");

export const lifeStories: LifeStory[] = [
  {
    id: "cyprus",
    name: { en: "Cyprus", lv: "Kipra", ru: "Кипр" },
    teaser: { en: "A month away, and the photos I came home with." },
    cover: flight,
    pages: [
      {
        id: "arrival",
        eyebrow: { en: "Autumn 2026" },
        title: { en: "This autumn took me to Cyprus." },
        body: {
          en: "Through Erasmus+, I spent a month in a health lab at the Cyprus University of Technology. I had never imagined working somewhere like that.",
        },
        media: { kind: "film", still: flight },
      },
      {
        id: "camera-roll",
        eyebrow: { en: "Camera roll" },
        title: { en: "What I saw there." },
        body: { en: "Eight photos from my phone. Drag them around, or tap one to open it." },
        media: {
          kind: "collage",
          photos: [
            photo("cyprus-mantis", "A praying mantis on a wooden table, very close"),
            photo("cyprus-palms", "Palm trees around a blue pool by the sea"),
            photo("cyprus-waterfall", "A waterfall running down a rock face into a pool with tree roots"),
            photo("cyprus-tower", "A person in silhouette in front of a tower lit in blue at night"),
            photo("cyprus-mosaic-cat", "A cat sitting on a floor mosaic"),
            photo("cyprus-promenade", "A promenade with palm trees and street lamps at night"),
            photo("cyprus-mantis-blue", "A praying mantis standing upright in blue light"),
            photo("cyprus-two-cats", "An orange cat and a dark cat on a stone wall"),
          ],
        },
      },
      {
        id: "home",
        eyebrow: { en: "Coming home" },
        title: { en: "The horizon got wider." },
        body: { en: "I adapted, worked on an API and R scripts, and came home seeing further than when I left." },
        media: { kind: "photo", photo: photo("cyprus-sea", "The shoreline seen from the water under heavy clouds") },
      },
    ],
  },
  {
    id: "solar",
    name: { en: "Solar cars", lv: "Saules auto", ru: "Солнечные машины" },
    teaser: { en: "Small cars, no batteries, one Sun Cup." },
    cover: solarCars,
    /* Newest year first. Add a page per year as its story and photos arrive. */
    pages: [
      {
        id: "2024",
        eyebrow: { en: "Saules kauss, 2024" },
        title: { en: "Vāģi II, third overall." },
        body: {
          en: "Saules kauss means the Sun Cup. School teams build small cars and boats that run on sunlight alone, then race them in Riga. In 2024 there were 32 teams, the sky was clear, and ours came third overall.",
        },
        media: { kind: "photo", photo: solarCars },
      },
      {
        id: "race-day",
        eyebrow: { en: "Race day" },
        title: { en: "Speed, strength and a written test." },
        body: {
          en: "The car is only part of the score. The sketch, the video and a knowledge test count too. This film from the organisers shows the day in 2024.",
        },
        link: { href: "https://www.cfi.lu.lv/en/solarcup2024/", label: { en: "About the 2024 cup" } },
        media: {
          kind: "youtube",
          id: "TDmZQNpPnM0",
          still: photo("solar-honeycomb", "A solar car with a honeycomb frame beside a car built from thin sticks"),
        },
      },
      {
        id: "workshop",
        eyebrow: { en: "The workshop" },
        title: { en: "Every gram counts." },
        body: {
          en: "A solar panel gives very little power, so the car has to weigh almost nothing. That is why the frame is full of holes and the wheels are so thin.",
        },
        media: { kind: "photo", photo: photo("solar-foam", "A solar car with a honeycomb frame on a stand in the workshop", 1050, 1204) },
      },
      {
        id: "cup",
        eyebrow: { en: "The cup" },
        title: { en: "It fits in one hand." },
        body: { en: "The work behind it did not." },
        media: { kind: "photo", photo: photo("solar-cup", "A hand holding the Saules kauss trophy", 787, 1400) },
      },
    ],
  },
  {
    id: "club",
    name: { en: "Robots and wires", lv: "Roboti un vadi", ru: "Роботы и провода" },
    teaser: { en: "From a sumo ring to a homemade CNC." },
    cover: photo("club-cnc", "An orange and black homemade CNC machine"),
    pages: [
      {
        id: "sumo",
        eyebrow: { en: "Where it started" },
        title: { en: "My first line of code had to win a fight." },
        body: {
          en: "It ran inside a LEGO Mindstorms NXT 2.0 and told a small sumo robot how to find its opponent and push it out of the ring. The robots in this photo are a newer generation, built on EV3. The rules never changed: stay inside the circle.",
        },
        media: { kind: "photo", photo: sumo },
      },
      {
        id: "cnc",
        eyebrow: { en: "RTU" },
        title: { en: "Then the machines got bigger." },
        body: { en: "At the RTU club we worked on a custom CNC machine, homemade from the frame up. Orange, black and a lot of wiring." },
        media: { kind: "photo", photo: photo("club-cnc", "An orange and black homemade CNC machine") },
      },
      {
        id: "wiring",
        eyebrow: { en: "Stepper motors" },
        title: { en: "Every wire has a name." },
        body: { en: "This one is ZB+. We were getting the stepper motors to turn, and each of them needs all of its wires in the right place before it moves at all." },
        media: { kind: "photo", photo: photo("club-wiring", "A finger holding a wire labelled ZB+ in front of a controller board") },
      },
      {
        id: "thanks",
        eyebrow: { en: "Thank you" },
        title: { en: "All props to RTU." },
        body: { en: "The skills and experience I got there are worth a lot to me, and I'm really glad I joined the club." },
        media: { kind: "photo", photo: photo("club-bench", "The electronics of the CNC machine open on a workbench, with tools around it") },
      },
      {
        id: "boards",
        eyebrow: { en: "And now" },
        title: { en: "Boards of my own." },
        body: { en: "I design PCBs, model parts in CAD and make them with CNC machining and 3D printing. This one is for a smart socket." },
        media: {
          kind: "photo",
          whole: true,
          photo: {
            src: "/pcb-3d-design.jpg",
            width: 680,
            height: 496,
            alt: { en: "3D render of a green smart socket PCB with an ESP32 C3 Mini" },
          },
        },
      },
    ],
  },
  {
    id: "die",
    name: { en: "The wrong die", lv: "Nepareizais kauliņš", ru: "Неправильный кубик" },
    teaser: { en: "Modelled with care. Dotted with confidence." },
    cover: dieRender,
    pages: [
      {
        id: "sketch",
        eyebrow: { en: "Fusion 360" },
        title: { en: "Every die starts as a square." },
        body: { en: "One flat sketch on a projector." },
        media: { kind: "photo", photo: photo("die-sketch", "A flat square sketch in Fusion 360 on a projector") },
      },
      {
        id: "extrude",
        eyebrow: { en: "Extrude" },
        title: { en: "Pull it, and it's a cube." },
        body: { en: "The first moment it stops being a drawing." },
        media: { kind: "photo", photo: photo("die-extrude", "A cube being pulled out of a sketch in Fusion 360") },
      },
      {
        id: "dots",
        eyebrow: { en: "Dots" },
        title: { en: "Round the edges, cut the dots." },
        body: { en: "One on top, then two, then three. So far, so good." },
        media: { kind: "photo", photo: photo("die-model", "The finished die model in Fusion 360 showing one, two and three dots") },
      },
      {
        id: "loaded",
        eyebrow: { en: "Render" },
        title: { en: "Then someone counted." },
        body: { en: "On a real die, opposite sides add up to seven, so the 1 and the 6 never touch. On mine they are neighbours." },
        quote: { en: "It isn't wrong. It's loaded." },
        media: { kind: "die", photo: dieRender },
      },
    ],
  },
];
