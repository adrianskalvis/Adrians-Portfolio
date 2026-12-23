import { storyPhoto, type Copy, type StoryLink, type StoryPhoto } from "./copy";

export type ProjectKey = "swipeagami" | "blog" | "kiberdross" | "mini-game";

/* A project story reads top to bottom: text, then whatever shows what the text is about. */
export type StoryBlock =
  | { text: Copy }
  | { photos: StoryPhoto[]; caption: Copy }
  | { quote: Copy }
  | { link: StoryLink };

export type ProjectStory = {
  headline: Copy;
  blocks: StoryBlock[];
  /** A vertical YouTube video shown instead of the project's own ad. */
  short?: { id: string; still: StoryPhoto };
};

const fold = (name: string, en: string, lv: string, ru: string) => storyPhoto(name, 640, 1090, { en, lv, ru });

export const projectStories: Record<ProjectKey, ProjectStory> = {
  swipeagami: {
    headline: {
      en: "It started with a gum wrapper on a bus",
      lv: "Viss sākās ar košļenes papīriņu autobusā",
      ru: "Всё началось с обёртки от жвачки в автобусе",
    },
    blocks: [
      {
        text: {
          en: "I have liked origami since I was little. The best thing I could ever fold was a water bomb, and then I basically forgot how to make anything at all.",
          lv: "Origami man patīk kopš bērnības. Labākais, ko jebkad pratu uzlocīt, bija ūdens bumba, un pēc tam es būtībā aizmirsu, kā vispār kaut ko locīt.",
          ru: "Оригами мне нравится с детства. Лучшее, что я умел складывать, была водяная бомбочка, а потом я, по сути, забыл, как вообще что-то складывать.",
        },
      },
      {
        text: {
          en: "Then one day I was sitting on a bus in another country with a gum wrapper that a friend had passed me, and I thought I could turn it into something nice as a thank you, maybe a swan, since that is the one everybody knows. YouTube wasn't loading because I had turned my mobile data off, and all I could find in the browser was one big sheet with every single step drawn on it at once.",
          lv: "Tad kādu dienu sēdēju autobusā citā valstī ar košļenes papīriņu, ko man bija iedevis draugs, un nodomāju, ka pateicībā varētu no tā uztaisīt kaut ko jauku, varbūt gulbi, jo to taču zina visi. YouTube nevērās vaļā, jo biju izslēdzis mobilos datus, un pārlūkā atradu tikai vienu lielu lapu, kurā visi soļi bija uzzīmēti uzreiz.",
          ru: "А потом я как-то сидел в автобусе в другой стране с обёрткой от жвачки, которую мне передал друг, и подумал, что в благодарность можно сделать из неё что-нибудь красивое, например лебедя, ведь его знают все. YouTube не открывался, потому что я выключил мобильный интернет, а в браузере нашёлся только один большой лист, на котором все шаги были нарисованы сразу.",
        },
      },
      {
        photos: [
          fold("swipegami-ready", "Swipegami says the swan will be about 3 cm long", "Swipegami raksta, ka gulbis būs apmēram 3 cm garš", "Swipegami пишет, что лебедь будет длиной около 3 см"),
          fold("swipegami-corner", "First fold: the top corner goes down to the side edge", "Pirmais locījums: augšējais stūris līdz sānu malai", "Первый сгиб: верхний угол к боковому краю"),
          fold("swipegami-edges", "Third step of eleven: fold the lower edges to the centre", "Trešais solis no vienpadsmit: apakšējās malas uz vidu", "Третий шаг из одиннадцати: нижние края к центру"),
          fold("swipegami-turn", "Fourth step of eleven: turn the paper over", "Ceturtais solis no vienpadsmit: apgriez papīru otrādi", "Четвёртый шаг из одиннадцати: переверните бумагу"),
        ],
        caption: {
          en: "The app today, set to a gum wrapper",
          lv: "Lietotne šobrīd ar iestatītu košļenes papīriņu",
          ru: "Приложение сегодня, выбрана обёртка от жвачки",
        },
      },
      {
        text: {
          en: "I kept zooming in and out, trying to see each small fold, and in the end I managed to do it. But the whole time I was thinking that it could be so much easier, with something that works offline and shows one step at a time, so that one hand can hold the paper while the other one swipes. That is how Swipegami happened, and gum wrapper is still one of the paper sizes you can choose.",
          lv: "Es visu laiku tuvināju un tālināju, lai saskatītu katru mazo locījumu, un beigās man tas izdevās. Bet visu laiku domāju, ka to varētu izdarīt daudz vienkāršāk, ar kaut ko, kas strādā bez interneta un rāda pa vienam solim, lai ar vienu roku var turēt papīru un ar otru pārvilkt ekrānu. Tā radās Swipegami, un košļenes papīriņš tur joprojām ir viens no papīra izmēriem, ko var izvēlēties.",
          ru: "Я то приближал, то отдалял лист, чтобы разглядеть каждый маленький сгиб, и в конце концов у меня получилось. Но всё это время я думал, что это могло бы быть намного проще, если бы что-то работало без интернета и показывало по одному шагу, чтобы одной рукой держать бумагу, а другой листать. Так и появился Swipegami, и обёртка от жвачки до сих пор есть среди размеров бумаги.",
        },
      },
    ],
  },
  blog: {
    headline: {
      en: "It wasn't supposed to be Windows 95 at all",
      lv: "Tam vispār nebija jābūt Windows 95",
      ru: "Это вообще не должен был быть Windows 95",
    },
    blocks: [
      {
        text: {
          en: "At first I wanted a Y2K look, but somehow the silver hit me, so I started making everything silver. Then I thought that if it's silver, it needs that signature blue as well, and after that the buttons started getting their white and black edges one after another, until I looked at the whole thing and realised that I had made Windows 95.",
          lv: "Sākumā gribēju Y2K stilu, bet kaut kā iepatikās sudrabs, un es sāku visu taisīt sudrabainu. Tad nodomāju, ka pie sudraba vajag arī to raksturīgo zilo, un pēc tam pogas cita pēc citas dabūja savas baltās un melnās malas, līdz paskatījos uz visu kopā un sapratu, ka esmu uztaisījis Windows 95.",
          ru: "Сначала я хотел стиль Y2K, но почему-то меня зацепило серебро, и я начал делать серебряным всё. Потом подумал, что к серебру нужен и тот самый фирменный синий, а после этого кнопки одна за другой получили свои белые и чёрные края, пока я не посмотрел на всё целиком и не понял, что сделал Windows 95.",
        },
      },
      {
        photos: [
          {
            src: "/project-previews/windows95-blog.jpg",
            width: 600,
            height: 900,
            alt: {
              en: "An early version of the blog with three columns and a music player",
              lv: "Agrīna bloga versija ar trim kolonnām un mūzikas atskaņotāju",
              ru: "Ранняя версия блога с тремя колонками и музыкальным плеером",
            },
          },
          storyPhoto("blog-player", 700, 838, {
            en: "The music player of the blog today",
            lv: "Bloga mūzikas atskaņotājs šobrīd",
            ru: "Музыкальный плеер блога сегодня",
          }),
        ],
        caption: {
          en: "An early version still running on my computer, and the player as it looks now",
          lv: "Agrīna versija vēl manā datorā un atskaņotājs, kāds tas ir tagad",
          ru: "Ранняя версия ещё на моём компьютере и плеер, каким он стал",
        },
      },
      {
        text: {
          en: "I had seen a bunch of sites like that at the time and I was a real fan of the designs, especially the ones with a music player built right into the page. Mine had a lot of other music on it in the beginning, but in the end I stuck with Windows 95 all the way, together with the music from those years or a bit older.",
          lv: "Tajā laikā biju redzējis daudz šādu lapu un tiešām fanoju par to dizainu, īpaši par tām, kurās mūzikas atskaņotājs ir iebūvēts pašā lapā. Manējā sākumā bija daudz citas mūzikas, bet beigās paliku pie Windows 95 līdz galam, arī ar tā laika vai mazliet vecāku mūziku.",
          ru: "Тогда я видел много таких сайтов и был настоящим фанатом их дизайна, особенно тех, где музыкальный плеер встроен прямо в страницу. На моём сначала было много другой музыки, но в итоге я остался с Windows 95 до конца, вместе с музыкой тех лет или чуть старше.",
        },
      },
    ],
  },
  kiberdross: {
    headline: {
      en: "It began as a student company and a problem we wanted to solve",
      lv: "Sākās ar mācību uzņēmumu un problēmu, ko gribējām atrisināt",
      ru: "Всё началось с учебной компании и проблемы, которую мы хотели решить",
    },
    short: {
      id: "ZPqifuQpDjw",
      still: storyPhoto("kiberdross-short", 720, 1280, {
        en: "KiberDrošs open on a phone, choosing the text size",
        lv: "KiberDrošs telefonā, izvēlas teksta izmēru",
        ru: "KiberDrošs на телефоне, выбор размера текста",
      }),
    },
    blocks: [
      {
        text: {
          en: "Junior Achievement Latvia has a programme where students start a small company of their own while they are still at school. We wanted ours to be tied to our profession and to an actual problem that we could try to solve, and that is how we got to cybersecurity.",
          lv: "Junior Achievement Latvia ir skolēnu mācību uzņēmumu programma, kurā vēl skolas laikā izveido paši savu mazu uzņēmumu. Mēs gribējām, lai mūsējais ir saistīts ar mūsu profesiju un ar īstu problēmu, ko varam mēģināt atrisināt, un tā nonācām pie kiberdrošības.",
          ru: "У Junior Achievement Latvia есть программа, в которой ещё во время учёбы создают свою маленькую компанию. Мы хотели, чтобы наша была связана с нашей профессией и с настоящей проблемой, которую можно попробовать решить, и так пришли к кибербезопасности.",
        },
      },
      {
        text: {
          en: "Initially we thought of calling it CyberSafe, but then we realised that it is made for people in Latvia and really needs a Latvian name, so it became KiberDrošs.",
          lv: "Sākumā domājām to saukt par CyberSafe, bet tad sapratām, ka tas ir domāts cilvēkiem Latvijā un tam tiešām vajag latvisku nosaukumu, un tā tas kļuva par KiberDrošs.",
          ru: "Сначала мы думали назвать его CyberSafe, но потом поняли, что он сделан для людей в Латвии и ему правда нужно латышское имя, и так он стал KiberDrošs.",
        },
      },
      {
        photos: [
          storyPhoto("kiberdross-start", 640, 1090, {
            en: "The KiberDrošs start page asking if you would recognise a scammer",
            lv: "KiberDrošs sākumlapa ar jautājumu, vai atpazītu krāpnieku",
            ru: "Стартовая страница KiberDrošs с вопросом, узнаете ли вы мошенника",
          }),
          {
            src: "/work-samples/kiberdross.png",
            width: 1976,
            height: 1752,
            alt: {
              en: "The first of twelve levels, shown as a desk with a computer and a phone",
              lv: "Pirmais no divpadsmit līmeņiem, galds ar datoru un telefonu",
              ru: "Первый из двенадцати уровней, стол с компьютером и телефоном",
            },
          },
        ],
        caption: {
          en: "The start page and the first of the twelve levels",
          lv: "Sākumlapa un pirmais no divpadsmit līmeņiem",
          ru: "Стартовая страница и первый из двенадцати уровней",
        },
      },
      {
        text: {
          en: "You go through twelve short levels with practice calls, messages, emails and links, and after every answer the site explains why it was right or wrong. With that idea we got into TechTrack, where I had to stand up and present it in front of a full hall.",
          lv: "Tajā ir divpadsmit īsi līmeņi ar mācību zvaniem, īsziņām, e-pastiem un saitēm, un pēc katras atbildes lapa paskaidro, kāpēc tā bija pareiza vai nepareiza. Ar šo ideju tikām TechTrack, kur man bija jākāpj uz skatuves un jāstāsta par to pilnai zālei.",
          ru: "В нём двенадцать коротких уровней с учебными звонками, сообщениями, письмами и ссылками, и после каждого ответа сайт объясняет, почему он был верным или неверным. С этой идеей мы попали на TechTrack, где мне пришлось выйти на сцену и рассказать о ней полному залу.",
        },
      },
      {
        photos: [
          storyPhoto("stage-hall", 1800, 1200, {
            en: "The TechTrack hall from above, Adrian on the stage",
            lv: "TechTrack zāle no augšas, Adrians uz skatuves",
            ru: "Зал TechTrack сверху, Адриан на сцене",
          }),
        ],
        caption: { en: "TechTrack, photo by JA Latvia", lv: "TechTrack, JA Latvia foto", ru: "TechTrack, фото JA Latvia" },
      },
      {
        quote: {
          en: "If you think you can speak in public, you may be dead wrong. At least I was.",
          lv: "Ja domā, ka proti runāt publikas priekšā, tu vari ļoti kļūdīties. Es vismaz kļūdījos.",
          ru: "Если думаешь, что умеешь выступать на публике, можешь сильно ошибаться. Я вот ошибался.",
        },
      },
    ],
  },
  "mini-game": {
    headline: {
      en: "I wanted to show students what you can do with programming",
      lv: "Gribēju parādīt skolēniem, ko var izdarīt ar programmēšanu",
      ru: "Я хотел показать ученикам, что можно сделать с помощью программирования",
    },
    blocks: [
      {
        text: {
          en: "I'm a big Nintendo fan. I wouldn't call myself a huge Zelda fan, but I really love the graphics and the way it all looks, so when I was thinking about what I could make that was simple enough, a 2D game felt like the obvious answer.",
          lv: "Esmu liels Nintendo fans. Par milzīgu Zelda fanu sevi nesauktu, bet man ļoti patīk tās grafika un tas, kā viss izskatās, tāpēc, domājot, ko pietiekami vienkāršu es varētu uztaisīt, 2D spēle šķita pašsaprotama atbilde.",
          ru: "Я большой фанат Nintendo. Огромным фанатом Zelda я бы себя не назвал, но мне очень нравится графика и то, как всё это выглядит, поэтому, когда я думал, что достаточно простое можно сделать, 2D-игра показалась очевидным ответом.",
        },
      },
      {
        photos: [
          {
            src: "/project-previews/mini-game-portrait.jpg",
            width: 500,
            height: 900,
            alt: {
              en: "The game with a forest path on top and a box for typing commands below",
              lv: "Spēle ar meža taku augšā un lauku komandu rakstīšanai apakšā",
              ru: "Игра: сверху лесная тропа, снизу поле для ввода команд",
            },
          },
        ],
        caption: {
          en: "You walk by writing code, and iet(); means go",
          lv: "Staigā, rakstot kodu, un iet(); nozīmē iet",
          ru: "Чтобы идти, нужно писать код, и iet(); значит «идти»",
        },
      },
      {
        text: {
          en: "I didn't know anything about making games and was only just learning what sprites are, so I made almost all of it with Gemini, and I was honestly shocked by the result. For now you can only play it in Latvian, because I still can't bring myself to sit down and translate it, but someday I might.",
          lv: "Par spēļu veidošanu nezināju neko un tikai mācījos, kas ir spraiti, tāpēc gandrīz visu uztaisīju kopā ar Gemini, un rezultāts mani tiešām pārsteidza. Pagaidām to var spēlēt tikai latviski, jo joprojām nevaru saņemties apsēsties un to iztulkot, bet kādreiz varbūt izdarīšu.",
          ru: "Я ничего не знал о создании игр и только узнавал, что такое спрайты, поэтому почти всё сделал вместе с Gemini, и результат меня правда поразил. Пока в неё можно играть только на латышском, потому что я всё не могу заставить себя сесть и перевести её, но когда-нибудь, может быть, сделаю.",
        },
      },
      {
        text: {
          en: "The idea of how it works came from my teacher, who had already made a similar little game where you can try out programming. The style is mine, and I think I made it a bit more fun and more like a real game, but without my first coding teachers I don't think this would even exist.",
          lv: "Ideja par to, kā tā darbojas, nāca no mana skolotāja, kurš jau bija uztaisījis līdzīgu mazu spēli, kurā var izmēģināt programmēšanu. Stils ir mans, un, manuprāt, es to padarīju mazliet jautrāku un līdzīgāku īstai spēlei, bet bez maniem pirmajiem programmēšanas skolotājiem tās, visticamāk, vispār nebūtu.",
          ru: "Идея того, как она работает, пришла от моего учителя, который уже сделал похожую маленькую игру, где можно попробовать программирование. Стиль мой, и, по-моему, я сделал её чуть веселее и больше похожей на настоящую игру, но без моих первых учителей программирования её, наверное, вообще бы не было.",
        },
      },
      {
        link: {
          href: "https://www.proti.lv/",
          label: { en: "Play my teacher's game", lv: "Izspēlēt mana skolotāja spēli", ru: "Сыграть в игру моего учителя" },
        },
      },
    ],
  },
};
