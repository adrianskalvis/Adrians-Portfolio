import type { Copy, StoryLink } from "./copy";

export type ProjectKey = "swipeagami" | "blog" | "kiberdross" | "mini-game";

type StoryPart = { heading: Copy; body: Copy; link?: StoryLink };

export type ProjectStory = {
  headline: Copy;
  parts: StoryPart[];
  quote: Copy;
};

/* The story beside each project's video. */
export const projectStories: Record<ProjectKey, ProjectStory> = {
  swipeagami: {
    headline: { en: "It started with a gum wrapper." },
    parts: [
      {
        heading: { en: "The bus" },
        body: {
          en: "I liked origami as a kid. The best thing I ever folded was a water bomb, and then I forgot how to make anything at all. Years later I was on a bus abroad, holding a gum wrapper a friend had passed me. I wanted to give something nice back. Maybe a swan.",
        },
      },
      {
        heading: { en: "One big sheet" },
        body: {
          en: "My mobile data was off, so YouTube was out. What I found in the browser was a single sheet with every step on it. I zoomed in on each small fold, one after another, until it worked.",
        },
      },
      {
        heading: { en: "The idea" },
        body: {
          en: "What if there was something that worked offline, with one fold on the screen at a time? That became Swipegami.",
        },
      },
    ],
    quote: { en: "One hand folds. The other one swipes." },
  },
  blog: {
    headline: { en: "It was never meant to be Windows 95." },
    parts: [
      {
        heading: { en: "Silver first" },
        body: {
          en: "I wanted a Y2K look. Then silver caught my eye, so I made it silver. Silver asked for that signature blue. Then the buttons picked up a white edge and a black edge, one by one, and the whole thing had turned into Windows 95.",
        },
      },
      {
        heading: { en: "The music" },
        body: {
          en: "I was a real fan of sites like that, especially the ones with a music player built in. I had plenty of other tracks on it at first. In the end I kept to Windows 95 and a few sounds that are a little older.",
        },
      },
    ],
    quote: { en: "I chose the silver. Windows 95 chose itself." },
  },
  kiberdross: {
    headline: { en: "A school company with a real problem to solve." },
    parts: [
      {
        heading: { en: "The start" },
        body: {
          en: "KiberDrošs began as a student company in the Junior Achievement Latvia programme. We wanted something tied to our profession that also worked on an actual problem. It was called CyberSafe first, and then it got its Latvian name.",
        },
      },
      {
        heading: { en: "What it does" },
        body: {
          en: "Twelve short levels let you practise on fake calls, texts, emails and links before a real one arrives. Every answer comes with the reason why it was right or wrong.",
        },
      },
      {
        heading: { en: "TechTrack" },
        body: {
          en: "Then we pitched it on stage at Junior Achievement Latvia's TechTrack. It was an amazing experience. I came away with inspiration, motivation and a much better idea of how to speak to a room.",
        },
      },
    ],
    quote: { en: "If you think you can speak in public, you may be dead wrong. At least I was." },
  },
  "mini-game": {
    headline: { en: "A small game that shows what code can do." },
    parts: [
      {
        heading: { en: "The look" },
        body: {
          en: "I'm a big Nintendo fan. Not necessarily a huge Zelda fan, but I love how those games look. So I asked myself what I could make that was simple, and the answer was a 2D game.",
        },
      },
      {
        heading: { en: "The build" },
        body: {
          en: "I knew nothing about making games. I learned what sprites are and made almost all of it with Gemini, and I was shocked by how far that got me. It speaks Latvian for now. Other languages might come someday.",
        },
      },
      {
        heading: { en: "The credit" },
        body: {
          en: "The core idea came from my teacher, who had already made a small game for trying out programming. The style is mine, and I made it a bit more of a game. Without my first coding teachers it would not exist.",
        },
        link: { href: "https://www.proti.lv/", label: { en: "Play my teacher's game", lv: "Izspēlē mana skolotāja spēli", ru: "Игра моего учителя" } },
      },
    ],
    quote: { en: "I wanted to show students what is possible." },
  },
};
