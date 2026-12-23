import { storyPhoto, type Copy, type StoryLink, type StoryPhoto } from "./copy";

export type Film = { year: string; name: string; id: string; still: StoryPhoto; body: Copy };

export type StoryMedia =
  /** `whole` shows the full picture instead of filling the frame, for wide drawings. */
  | { kind: "photo"; photo: StoryPhoto; whole?: boolean }
  /** A large photo with a smaller one resting on its corner. */
  | { kind: "pair"; photos: [StoryPhoto, StoryPhoto] }
  /** A short muted film that plays by itself while its page is on screen. */
  | { kind: "clip"; src: string; still: StoryPhoto }
  | { kind: "collage"; photos: StoryPhoto[] }
  /** Nothing loads from YouTube until the visitor presses play. */
  | { kind: "youtube"; id: string; still: StoryPhoto }
  /** One screen and a year picker, newest first. Each year brings its own text. */
  | { kind: "films"; films: Film[] };

export type StoryPage = {
  id: string;
  /** full: the picture fills the page and the text lies on it. split: side by side.
      split-reverse: text first. wide: a landscape picture in its own shape. */
  layout: "full" | "split" | "split-reverse" | "wide" | "collage" | "films";
  eyebrow: Copy;
  title: Copy;
  body?: Copy;
  link?: StoryLink;
  /** Final standings, first place first. `ours` marks our own team. */
  results?: { heading: Copy; rows: { team: string; school: Copy; ours?: boolean }[] };
  credit?: Copy;
  media: StoryMedia;
};

export type LifeStory = {
  id: "cyprus" | "solar" | "club" | "stage";
  name: Copy;
  teaser: Copy;
  cover: StoryPhoto;
  pages: StoryPage[];
};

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

const honeycomb = storyPhoto("solar-honeycomb", 892, 820, {
  en: "The solar car Vāģi II with a honeycomb frame, thin wheels and two solar panels",
  lv: "Saules auto Vāģi II ar šūnu rāmi, plāniem riteņiem un diviem saules paneļiem",
  ru: "Солнечная машина Vāģi II с рамой в виде сот, тонкими колёсами и двумя солнечными панелями",
});

const onStage = storyPhoto("stage-me", 1800, 1200, {
  en: "Adrian speaking into a microphone on the TechTrack stage, seen from the audience",
  lv: "Adrians runā mikrofonā uz TechTrack skatuves, skats no zāles",
  ru: "Адриан говорит в микрофон на сцене TechTrack, вид из зала",
});

const cnc = storyPhoto("club-cnc", 1050, 1400, {
  en: "An orange and black homemade CNC machine",
  lv: "Oranžmelna paštaisīta CNC iekārta",
  ru: "Оранжево-чёрный самодельный станок с ЧПУ",
});

const jaPhoto: Copy = { en: "Photo: JA Latvia", lv: "Foto: JA Latvia", ru: "Фото: JA Latvia" };

export const lifeStories: LifeStory[] = [
  {
    id: "cyprus",
    name: { en: "Cyprus", lv: "Kipra", ru: "Кипр" },
    teaser: {
      en: "A month abroad, a lab I never expected to work in, and one very photogenic cat.",
      lv: "Mēnesis ārzemēs, laboratorija, kurā nebiju gaidījis strādāt, un viens ļoti fotogēnisks kaķis.",
      ru: "Месяц за границей, лаборатория, в которой я не ожидал работать, и один очень фотогеничный кот.",
    },
    cover: flight,
    pages: [
      {
        id: "arrival",
        layout: "full",
        eyebrow: { en: "Autumn 2026", lv: "2026. gada rudens", ru: "Осень 2026" },
        title: {
          en: "I had never imagined myself working in a lab in Cyprus",
          lv: "Nekad nebiju iedomājies, ka strādāšu laboratorijā Kiprā",
          ru: "Я никогда не думал, что буду работать в лаборатории на Кипре",
        },
        body: {
          en: "But then Erasmus+ happened, and one night I was walking across the tarmac in Riga with my backpack, and by the morning we were watching the sun come up over the wing. I spent a month in a health lab at the Cyprus University of Technology, which is about the last place I expected programming to take me.",
          lv: "Bet tad bija Erasmus+, un kādā naktī es ar mugursomu gāju pāri Rīgas lidostas laukumam uz lidmašīnu, un no rīta mēs jau skatījāmies, kā virs spārna lec saule. Mēnesi pavadīju Kipras Tehnoloģiju universitātes veselības laboratorijā, un tā laikam ir pēdējā vieta, kur es būtu gaidījis nonākt ar programmēšanu.",
          ru: "Но потом случился Erasmus+, и однажды ночью я шёл с рюкзаком по лётному полю в Риге, а утром мы уже смотрели, как над крылом встаёт солнце. Месяц я провёл в лаборатории здоровья Кипрского технологического университета, и это, наверное, последнее место, куда, как мне казалось, меня приведёт программирование.",
        },
        media: {
          kind: "clip",
          src: "/stories/cyprus-open.mp4",
          still: storyPhoto("cyprus-open", 720, 1280, {
            en: "An orange line of sunrise over the dark wing, seen from the plane",
            lv: "Oranža saullēkta josla virs tumšā spārna, skats no lidmašīnas",
            ru: "Оранжевая полоса рассвета над тёмным крылом, вид из самолёта",
          }),
        },
      },
      {
        id: "island",
        layout: "collage",
        eyebrow: { en: "Around the island", lv: "Pa salu", ru: "По острову" },
        title: {
          en: "After work there was still a whole island to walk around",
          lv: "Pēc darba vēl bija visa sala, ko apstaigāt",
          ru: "После работы оставался ещё целый остров",
        },
        body: {
          en: "I came home with a phone full of photos, and these are the ones I would show you first. The black cat knew exactly when it was being photographed, and the person standing in front of the blue tower is me. You can drag the photos around, or tap one to see it bigger.",
          lv: "Mājās atgriezos ar pilnu telefonu bilžu, un šīs ir tās, kuras es parādītu vispirms. Melnais kaķis pavisam noteikti zināja, kad viņu fotografē, un tas, kurš stāv pie zilās ēkas, esmu es. Bildes vari pavilkt, kur gribi, vai pieskarties kādai, lai to apskatītu lielāku.",
          ru: "Домой я вернулся с полным телефоном фотографий, и эти я бы показал первыми. Чёрный кот точно знал, когда его снимают, а человек у синего здания это я. Фотографии можно двигать или нажать на любую, чтобы рассмотреть её поближе.",
        },
        media: {
          kind: "collage",
          photos: [
            storyPhoto("cyprus-tower", 1050, 1400, {
              en: "Adrian from behind, looking up at a tower lit in blue at night",
              lv: "Adrians no muguras, skatās uz naktī zili izgaismotu ēku",
              ru: "Адриан со спины смотрит на здание с синей ночной подсветкой",
            }),
            storyPhoto("cyprus-palms", 1050, 1400, {
              en: "Palm trees around a blue pool by the sea",
              lv: "Palmas ap zilu baseinu pie jūras",
              ru: "Пальмы вокруг голубого бассейна у моря",
            }),
            storyPhoto("cyprus-cat", 1050, 1400, {
              en: "A black cat lying on its back on a wooden table and looking at the camera",
              lv: "Melns kaķis guļ uz muguras uz koka galda un skatās kamerā",
              ru: "Чёрный кот лежит на спине на деревянном столе и смотрит в камеру",
            }),
            storyPhoto("cyprus-sunset", 1050, 1400, {
              en: "The sun going down behind a terrace with wooden chairs",
              lv: "Saule riet aiz terases ar koka krēsliem",
              ru: "Солнце садится за террасой с деревянными креслами",
            }),
            storyPhoto("cyprus-roofs", 1050, 1400, {
              en: "Red roofs, the harbour and a white sail on the blue sea",
              lv: "Sarkani jumti, osta un balta bura zilā jūrā",
              ru: "Красные крыши, порт и белый парус на синем море",
            }),
          ],
        },
      },
      {
        id: "home",
        layout: "full",
        eyebrow: { en: "The flight home", lv: "Lidojums mājās", ru: "Дорога домой" },
        title: {
          en: "I came home wanting to see even more of the world",
          lv: "Atgriezos ar vēlmi redzēt vēl vairāk pasaules",
          ru: "Я вернулся с желанием увидеть ещё больше мира",
        },
        body: {
          en: "At work I had an API and R scripts to deal with, and at the same time I was getting used to a new country, new people and a completely different kind of job. I came back with much broader horizons, and with the feeling that there is still a lot out there to see.",
          lv: "Darbā man bija API un R skripti, un vienlaikus bija jāpierod pie jaunas valsts, jauniem cilvēkiem un pavisam cita darba. Mājās atbraucu ar daudz plašāku skatu uz lietām un sajūtu, ka tur ārā vēl ir ļoti daudz, ko redzēt.",
          ru: "На работе у меня были API и скрипты на R, и одновременно я привыкал к новой стране, новым людям и совсем другой работе. Домой я приехал с куда более широким взглядом на вещи и с ощущением, что увидеть предстоит ещё очень многое.",
        },
        media: {
          kind: "clip",
          src: "/stories/cyprus-home.mp4",
          still: storyPhoto("cyprus-home", 1280, 720, {
            en: "The wing of the plane above clouds and fields",
            lv: "Lidmašīnas spārns virs mākoņiem un laukiem",
            ru: "Крыло самолёта над облаками и полями",
          }),
        },
      },
    ],
  },
  {
    id: "solar",
    name: { en: "Solar cars", lv: "Saules auto", ru: "Солнечные машины" },
    teaser: {
      en: "Three years of building small cars that run on nothing but light.",
      lv: "Trīs gadi, būvējot mazus auto, kas brauc tikai ar gaismu.",
      ru: "Три года мы строим маленькие машины, которые едут только на свету.",
    },
    cover: honeycomb,
    pages: [
      {
        id: "2024",
        layout: "split",
        eyebrow: { en: "Saules kauss, 2024", lv: "Saules kauss, 2024", ru: "Saules kauss, 2024" },
        title: {
          en: "The year Vāģi II came third",
          lv: "Gads, kad Vāģi II palika trešie",
          ru: "Год, когда Vāģi II стали третьими",
        },
        body: {
          en: "Saules kauss means Sun Cup, and it is held in Riga by the Institute of Solid State Physics of the University of Latvia. School teams race small cars there that run only on the light that falls on them. We called ours Vāģi II and gave it a honeycomb frame, because every gram you take off is a gram the motor doesn't have to pull, and in the end we came third out of 32 teams.",
          lv: "Saules kausu Rīgā rīko Latvijas Universitātes Cietvielu fizikas institūts, un tajā skolēnu komandas brauc ar maziem auto, ko darbina tikai gaisma. Savējo nosaucām par Vāģi II un rāmi taisījām šūnu rakstā, jo katrs noņemtais grams ir grams, kas motoram vairs nav jāvelk, un beigās 32 komandu konkurencē palikām trešie.",
          ru: "Saules kauss переводится как Кубок солнца, и проводит его в Риге Институт физики твёрдого тела Латвийского университета. Школьные команды гоняют там маленькие машины, которые едут только от света. Свою мы назвали Vāģi II и сделали ей раму в виде сот, потому что каждый снятый грамм мотору больше не нужно тянуть, и в итоге мы стали третьими из 32 команд.",
        },
        media: {
          kind: "pair",
          photos: [
            honeycomb,
            storyPhoto("solar-cup", 787, 1400, {
              en: "A hand holding the Saules kauss trophy",
              lv: "Roka tur Saules kausa balvu",
              ru: "Рука держит кубок Saules kauss",
            }),
          ],
        },
      },
      {
        id: "race-day",
        layout: "wide",
        eyebrow: { en: "Race day", lv: "Sacensību diena", ru: "День соревнований" },
        title: {
          en: "This is what the day itself looks like",
          lv: "Tā izskatās pati sacensību diena",
          ru: "Так выглядит сам день соревнований",
        },
        body: {
          en: "On 25 May 2024 there wasn't a single cloud in the sky, so everything happened outside, and the institute filmed the whole day. The final score adds up the sketch and the video you send in, the racing and a knowledge test, so a fast car on its own isn't enough to win.",
          lv: "2024. gada 25. maijā debesīs nebija neviena mākoņa, tāpēc viss notika ārā, un institūts nofilmēja visu dienu. Gala vērtējumā saskaita iesūtīto skici un video, braucienus un zināšanu testu, tāpēc ar ātru auto vien uzvarai nepietiek.",
          ru: "25 мая 2024 года на небе не было ни облачка, поэтому всё проходило на улице, а институт снял весь день. В итоговой оценке складываются присланные эскиз и видео, заезды и тест на знания, поэтому одной быстрой машины для победы мало.",
        },
        results: {
          heading: { en: "Overall result, 32 teams", lv: "Kopvērtējums, 32 komandas", ru: "Общий зачёт, 32 команды" },
          rows: [
            {
              team: "Tukšie termosi",
              school: { en: "Riga State Gymnasium No. 3", lv: "Rīgas Valsts 3. ģimnāzija", ru: "Рижская гос. гимназия № 3" },
            },
            {
              team: "Sava ceļa braucēji",
              school: { en: "Riga State Gymnasium No. 1", lv: "Rīgas Valsts 1. ģimnāzija", ru: "Рижская гос. гимназия № 1" },
            },
            {
              team: "Vāģi V2",
              school: {
                en: "That's us, Cēsis Children and Youth Centre",
                lv: "Tie esam mēs, Cēsu Bērnu un jauniešu centrs",
                ru: "Это мы, Цесисский детско-юношеский центр",
              },
              ours: true,
            },
          ],
        },
        link: {
          href: "https://www.cfi.lu.lv/sauleskauss2024/",
          label: { en: "Results on the institute's page", lv: "Rezultāti institūta lapā", ru: "Результаты на странице института" },
        },
        media: {
          kind: "youtube",
          id: "TDmZQNpPnM0",
          still: storyPhoto("solar-vagi2", 727, 590, {
            en: "The solar car Vāģi II from above, with its name on the front",
            lv: "Saules auto Vāģi II no augšas ar nosaukumu priekšpusē",
            ru: "Солнечная машина Vāģi II сверху, спереди видно название",
          }),
        },
      },
      {
        id: "every-car",
        layout: "films",
        eyebrow: { en: "Every car so far", lv: "Visi auto līdz šim", ru: "Все наши машины" },
        title: {
          en: "After that we just kept building",
          lv: "Pēc tam mēs vienkārši turpinājām būvēt",
          ru: "А потом мы просто продолжили строить",
        },
        media: {
          kind: "films",
          films: [
            {
              year: "2026",
              name: "Vāģi IV",
              id: "KdfHkkCwQkc",
              still: storyPhoto("solar-film-2026", 1234, 676, {
                en: "Hands trying out white foam parts for the car Vāģi IV",
                lv: "Rokas pielaiko baltas putuplasta detaļas auto Vāģi IV",
                ru: "Руки примеряют белые детали из пенопласта для машины Vāģi IV",
              }),
              body: {
                en: "We cut the body of the fourth car with a laser, except that the laser didn't quite get through, so we finished the shape by hand with a knife. It took several bodies before one of them fit the motor properly, and the motor drives both back wheels through two pulleys.",
                lv: "Ceturtā auto korpusu griezām ar lāzeri, tikai lāzers līdz galam cauri netika, tāpēc formu pabeidzām paši ar nazīti. Vajadzēja vairākus korpusus, līdz viens beidzot kārtīgi sadevās ar motoru, un motors caur diviem skriemeļiem dzen abus aizmugurējos riteņus.",
                ru: "Корпус четвёртой машины мы резали лазером, только до конца он не прорезал, и форму пришлось доделывать ножом. Понадобилось несколько корпусов, пока один наконец не подошёл к мотору, а мотор через два шкива крутит оба задних колеса.",
              },
            },
            {
              year: "2025",
              name: "Vāģi III",
              id: "LNlfpTIBhVo",
              still: storyPhoto("solar-film-2025", 1280, 675, {
                en: "Drawing the body of Vāģi III on a computer, with an earlier car on the desk",
                lv: "Vāģi III korpusa zīmēšana datorā, uz galda iepriekšējais auto",
                ru: "Корпус Vāģi III рисуют на компьютере, на столе стоит прошлая машина",
              }),
              body: {
                en: "We wanted this one to be so light that it would almost fly. The first body came out of the 3D printer in one piece and we knew straight away that it was too heavy, and even as two hollow halves it was still too heavy. In the end we made the whole thing out of foam, because that was the lightest material we could find, and since we shaped it for as little air resistance as possible it came out looking a lot like a banana.",
                lv: "Gribējām, lai šis ir tik viegls, ka gandrīz lido. Pirmo korpusu izprintējām 3D printerī vienā gabalā un uzreiz sapratām, ka tas ir par smagu, un arī no divām tukšām pusēm salikts tas joprojām bija par smagu. Beigās visu uztaisījām no putuplasta, jo tas bija vieglākais materiāls, kas bija pa rokai, un, tā kā gribējām pēc iespējas mazāku gaisa pretestību, auto sanāca gandrīz kā banāns.",
                ru: "Мы хотели, чтобы эта машина была такой лёгкой, что почти летела. Первый корпус напечатали на 3D-принтере целиком и сразу поняли, что он слишком тяжёлый, и даже из двух полых половинок он всё равно был слишком тяжёлым. В итоге мы сделали всё из пенопласта, потому что это был самый лёгкий материал под рукой, а раз сопротивление воздуха должно было быть поменьше, машина получилась почти как банан.",
              },
            },
            {
              year: "2024",
              name: "Vāģi II",
              id: "7cYKC6mGf1s",
              still: storyPhoto("solar-film-2024", 1280, 720, {
                en: "Adrian beside the 3D printers in the 2024 film",
                lv: "Adrians pie 3D printeriem 2024. gada video",
                ru: "Адриан у 3D-принтеров в видео 2024 года",
              }),
              body: {
                en: "This is our own film from the honeycomb year, about how we first drew the parts on a computer, then printed and cut them, and then tested them until there was a real car standing on the table.",
                lv: "Šis ir mūsu pašu video no šūnu rāmja gada par to, kā detaļas vispirms uzzīmējām datorā, tad izprintējām un izgriezām un pēc tam pārbaudījām, līdz uz galda stāvēja īsts auto.",
                ru: "Это наше собственное видео того года, когда рама была в виде сот. В нём мы сначала рисуем детали на компьютере, потом печатаем и вырезаем их, а потом проверяем, пока на столе не появляется настоящая машина.",
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: "club",
    name: { en: "Robots and wires", lv: "Roboti un vadi", ru: "Роботы и провода" },
    teaser: {
      en: "It started with two robots in a ring and led to a homemade CNC machine.",
      lv: "Sākās ar diviem robotiem ringā un aizveda līdz paštaisītai CNC iekārtai.",
      ru: "Началось с двух роботов на ринге, а дошло до самодельного станка с ЧПУ.",
    },
    cover: cnc,
    pages: [
      {
        id: "sumo",
        layout: "split-reverse",
        eyebrow: { en: "Where it started", lv: "Kā tas sākās", ru: "С чего всё началось" },
        title: {
          en: "My first program had to win a fight",
          lv: "Manai pirmajai programmai bija jāuzvar cīņā",
          ru: "Моя первая программа должна была победить в бою",
        },
        body: {
          en: "It ran inside a LEGO Mindstorms NXT 2.0, and it had to find the other robot and push it out of the ring before getting pushed out itself. I barely understood what I was writing, but watching it move was so interesting that I kept going. The robots in the photo are newer ones, EV3, and the fight is still the same.",
          lv: "Tā darbojās LEGO Mindstorms NXT 2.0 robotā, un tai bija jāatrod otrs robots un jāizstumj no ringa, pirms izstumj to pašu. Es gandrīz nesapratu, ko rakstu, bet skatīties, kā robots kustas, bija tik interesanti, ka turpināju. Bildē ir jau jaunāki roboti, EV3, bet cīņa joprojām ir tā pati.",
          ru: "Она работала в роботе LEGO Mindstorms NXT 2.0 и должна была найти второго робота и вытолкнуть его с ринга раньше, чем вытолкнут её саму. Я почти не понимал, что пишу, но смотреть, как робот двигается, было так интересно, что я продолжил. На фото роботы уже поновее, EV3, а бой всё тот же.",
        },
        media: {
          kind: "photo",
          photo: storyPhoto("club-sumo", 1050, 1400, {
            en: "Two LEGO sumo robots being set down inside a black ring",
            lv: "Divus LEGO sumo robotus noliek melnā ringā",
            ru: "Двух роботов-сумоистов из LEGO ставят на чёрный ринг",
          }),
        },
      },
      {
        id: "cnc",
        layout: "collage",
        eyebrow: { en: "The RTU club", lv: "RTU pulciņš", ru: "Кружок RTU" },
        title: {
          en: "Then I got to work on a homemade CNC machine",
          lv: "Pēc tam strādāju pie paštaisītas CNC iekārtas",
          ru: "Потом я работал над самодельным станком с ЧПУ",
        },
        body: {
          en: "It is a custom machine, orange and black and full of wires, and we worked on it at the RTU club. When I took these photos we were getting the step motors to run, which meant a lot of wiring, and a lot of small yellow labels so that we knew which wire was which.",
          lv: "Tā ir pašu būvēta iekārta, oranža ar melnu un pilna ar vadiem, un pie tās strādājām RTU pulciņā. Kad uzņēmu šīs bildes, mēs darbinājām soļu motorus, un tas nozīmēja ļoti daudz vadu un ļoti daudz mazu dzeltenu uzlīmju, lai zinātu, kurš vads ir kurš.",
          ru: "Это самодельный станок, оранжево-чёрный и полный проводов, и мы работали над ним в кружке RTU. Когда я делал эти фото, мы запускали шаговые двигатели, а это очень много проводов и очень много маленьких жёлтых наклеек, чтобы понимать, какой провод какой.",
        },
        media: {
          kind: "collage",
          photos: [
            cnc,
            storyPhoto("club-wiring", 1050, 1400, {
              en: "A finger holding a wire labelled ZB+ in front of a controller board",
              lv: "Pirksts tur vadu ar uzlīmi ZB+ pie vadības plates",
              ru: "Палец держит провод с наклейкой ZB+ у платы управления",
            }),
            storyPhoto("club-bench", 1050, 1400, {
              en: "The electronics of the CNC machine open on a workbench, with tools around it",
              lv: "Atvērta CNC iekārtas elektronika uz darbgalda ar instrumentiem apkārt",
              ru: "Открытая электроника станка на верстаке, вокруг инструменты",
            }),
          ],
        },
      },
      {
        id: "boards",
        layout: "split",
        eyebrow: { en: "What stayed with me", lv: "Kas palika ar mani", ru: "Что осталось со мной" },
        title: {
          en: "All props to RTU for this",
          lv: "Par to visu liels paldies RTU",
          ru: "За всё это спасибо RTU",
        },
        body: {
          en: "The experience and the skills I got there are immensely valuable to me, and I'm really glad I went. These days I design my own circuit boards, model parts in CAD and make them on a CNC or a 3D printer, and the green one here is a board I designed for a smart socket.",
          lv: "Pieredze un prasmes, ko tur ieguvu, man ir ļoti vērtīgas, un es tiešām priecājos, ka gāju uz šo pulciņu. Tagad pats projektēju shēmas plates, modelēju detaļas CAD programmās un izgatavoju tās ar CNC vai 3D printeri, un šo zaļo plati izveidoju viedajai rozetei.",
          ru: "Опыт и навыки, которые я там получил, для меня очень ценны, и я правда рад, что ходил в этот кружок. Сейчас я сам проектирую печатные платы, моделирую детали в CAD и делаю их на ЧПУ или 3D-принтере, а эту зелёную плату я сделал для умной розетки.",
        },
        media: {
          kind: "photo",
          whole: true,
          photo: {
            src: "/pcb-3d-design.jpg",
            width: 680,
            height: 496,
            alt: {
              en: "3D render of a green smart socket PCB with an ESP32 C3 Mini",
              lv: "Zaļas viedās rozetes plates ar ESP32 C3 Mini 3D attēls",
              ru: "3D-изображение зелёной платы умной розетки с ESP32 C3 Mini",
            },
          },
        },
      },
    ],
  },
  {
    id: "stage",
    name: { en: "On stage", lv: "Uz skatuves", ru: "На сцене" },
    teaser: {
      en: "How I found out at TechTrack what public speaking really is.",
      lv: "Kā TechTrack uzzināju, ko patiesībā nozīmē runāt publikas priekšā.",
      ru: "Как на TechTrack я узнал, что такое публичное выступление на самом деле.",
    },
    cover: onStage,
    pages: [
      {
        id: "microphone",
        layout: "full",
        eyebrow: { en: "TechTrack", lv: "TechTrack", ru: "TechTrack" },
        title: {
          en: "If you think you can speak in public, you may be dead wrong. At least I was.",
          lv: "Ja domā, ka proti runāt publikas priekšā, tu vari ļoti kļūdīties. Es vismaz kļūdījos.",
          ru: "Если думаешь, что умеешь выступать на публике, можешь сильно ошибаться. Я вот ошибался.",
        },
        credit: jaPhoto,
        media: { kind: "photo", photo: onStage },
      },
      {
        id: "hall",
        layout: "wide",
        eyebrow: { en: "The hall", lv: "Zāle", ru: "Зал" },
        title: {
          en: "This is what it looked like from above",
          lv: "Šādi tas izskatījās no augšas",
          ru: "Так это выглядело сверху",
        },
        body: {
          en: "TechTrack is run by Junior Achievement Latvia, and we went there to present KiberDrošs, the cybersecurity project we started as a student company. The jury is sitting at the long table, the rest of the hall is behind them, and that is me on the left with the microphone.",
          lv: "TechTrack rīko Junior Achievement Latvia, un mēs tur prezentējām KiberDrošs, kiberdrošības projektu, ko sākām kā skolēnu mācību uzņēmumu. Pie garā galda sēž žūrija, aiz tās ir visa pārējā zāle, un kreisajā pusē ar mikrofonu esmu es.",
          ru: "TechTrack проводит Junior Achievement Latvia, и мы представляли там KiberDrošs, проект о кибербезопасности, который начали как школьную учебную компанию. За длинным столом сидит жюри, за ним весь остальной зал, а слева с микрофоном стою я.",
        },
        credit: jaPhoto,
        media: {
          kind: "photo",
          photo: storyPhoto("stage-hall", 1800, 1200, {
            en: "The TechTrack hall from above, Adrian on the stage and the jury and audience in front of it",
            lv: "TechTrack zāle no augšas, Adrians uz skatuves, priekšā žūrija un skatītāji",
            ru: "Зал TechTrack сверху, Адриан на сцене, перед ним жюри и зрители",
          }),
        },
      },
      {
        id: "team",
        layout: "wide",
        eyebrow: { en: "Afterwards", lv: "Pēc tam", ru: "После" },
        title: {
          en: "It was a whole amazing experience",
          lv: "Tā bija tiešām lieliska pieredze",
          ru: "Это был потрясающий опыт",
        },
        body: {
          en: "We were up there together, so in this photo my teammate has the microphone and I have the clicker. I came home with a lot of inspiration and motivation, and with speaking skills I definitely didn't have before I walked onto that stage.",
          lv: "Uz skatuves bijām kopā, tāpēc šajā bildē mikrofons ir manam komandas biedram, bet man rokās ir pults. Mājās aizbraucu ar lielu iedvesmu un motivāciju un ar runas prasmēm, kuru man pirms šīs skatuves noteikti nebija.",
          ru: "На сцене мы были вместе, поэтому на этом фото микрофон у моего товарища по команде, а у меня пульт. Домой я уехал с огромным вдохновением и мотивацией и с навыками выступления, которых до этой сцены у меня точно не было.",
        },
        link: {
          href: "https://kiberdross.com/",
          label: { en: "See KiberDrošs", lv: "Apskatīt KiberDrošs", ru: "Посмотреть KiberDrošs" },
        },
        credit: jaPhoto,
        media: {
          kind: "photo",
          photo: storyPhoto("stage-team", 1800, 1200, {
            en: "Adrian holding the clicker while a teammate speaks into the microphone",
            lv: "Adrians tur pulti, kamēr komandas biedrs runā mikrofonā",
            ru: "Адриан держит пульт, пока товарищ по команде говорит в микрофон",
          }),
        },
      },
    ],
  },
];
