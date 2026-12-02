export interface Project {
  id: number;
  slug: string;
  title: string;
  role: string;
  client: string;
  impact: string;
  description: string;
  image: string;
  photoCredit?: string;
  gallery?: string[];
  galleryCredits?: (string | null)[];
  year: string;
  location: string;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "eo-jongerendag",
    title: "EO-Jongerendag",
    role: "Artiestenbegeleider- en boeker",
    client: "Oneticketleft",
    impact: "Een onvergetelijke dag in Rotterdam Ahoy waar 15.000 jongeren samenkomen voor optredens van artiesten als Typhoon, Lecrae, Elevation Rhythm, Marc Floor, Rend Collective en Pjotr.",
    description: "Voor de EO-Jongerendag ben ik in het voortraject druk bezig met het ondersteunen van het boekingsproces van de artiesten. Dit houdt in dat ik, samen met een team, kijk naar de juiste invulling van de line-up op basis van optredens, doelgroep en de juiste mix. Daarnaast ben ik betrokken bij het contact met management en agencies. Tijdens de EO-Jongerendag ben ik met het team van Oneticketleft verantwoordelijk voor de internationale artiesten, van transport tot soundcheck en van show tot meet and greet.",
    image: "/eo-jongerdag.jpg",
    year: "2024-heden",
    location: "Rotterdam Ahoy",
    gallery: [
      "/eo-gallery-1.jpg",
      "/eo-gallery-2.jpg",
      "/eo-gallery-3.jpg"
    ]
  },
  {
    id: 8,
    slug: "the-groundbreakers-brand-experiences",
    title: "Yum Yum, Hoog Catharijne, PostNL & Veronica",
    role: "Project- en eventmanager",
    client: "The Groundbreakers",
    impact: "Diverse activaties en events voor The Groundbreakers: een Yum Yum × One Piece-piratenhaven in Hoog Catharijne, een Sinterklaasviering voor PostNL in Assen, Badeendjesbaai met een 8 meter hoge badeend in Hoog Catharijne en de guerrilla-tour van de Radio Veronica Cheersquad.",
    description: `Voor The Groundbreakers werk ik als project- en eventmanager aan uiteenlopende brand experiences en events. Van kinderfeest tot zomeractivatie en guerrilla-tour: steeds met dezelfde opdracht, namelijk het voortraject strak houden en op locatie zorgen dat het plan ook echt gebeurt.

## Yum Yum × One Piece pop-up — Hoog Catharijne, Utrecht

Ter ere van de samenwerking tussen Yum Yum en One Piece zetten we in Hoog Catharijne een complete piratenhaven neer. Bezoekers konden er op ontdekking: noodles proeven, aan het rad draaien, prijzen winnen en op de foto bij het WANTED-fotoframe. Als projectmanager zette ik de activatie de afgelopen maanden op touw voor The Groundbreakers en Heuschen & Schrouff Oriental Food, van ontwerp en drukwerk tot leveranciers, hosts en draaiboek. Drie dagen lang stond er geen moment stil: wat een drukte en wat een enthousiasme van alle noodle- en One Piece-fans.

## Badeendjesbaai — Hoog Catharijne, Utrecht

Acht weken lang draaide mijn werk vooral om badeendjes. Heel. Veel. Badeendjes. Voor Hoog Catharijne toverden we The Mall de Stadskamer om tot Badeendjesbaai: een zomerse activatie met een 8 meter hoge badeend, een creatieve zone en een badeendjesrace. Kinderen konden er hun eigen badeendje adopteren, waarbij alle opbrengsten naar Het Vergeten Kind gingen. Als projectmanager leidde ik het evenement zowel in de voorbereiding als op locatie in goede banen. Het werd een weekend met heel veel lachende gezichtjes, dobberende eendjes en mooie donaties.

## Radio Veronica Cheersquad — Den Haag & Nijmegen

In opdracht van Mediahuis Radio ontwikkelde en produceerde The Groundbreakers een guerrilla-activatie om de Top 3000 onder de aandacht te brengen: rebels, humoristisch en natuurlijk vol muziek. Een week lang dook de Cheersquad op onverwachte plekken in Nederland op, met pompons, campagneborden en een choreografie op een remix van de beste nummers aller tijden. Ik was eventmanager op locatie in Den Haag en Nijmegen en zorgde dat de squad daar op het juiste moment op de juiste plek stond.

## PostNL Sinterklaasviering — Assen

Als eventmanager op locatie zorgde ik dat de op- en afbouw strak verliep, dat de twee shows op één dag volgens planning werden gedraaid en dat hosts en techniek goed werden aangestuurd. Daarnaast deed ik de afstemming met de enige echte Sinterklaas, zodat alles achter de schermen soepel liep. Het resultaat was een groot en geslaagd kinderfeest.`,
    image: "/tgb-badeendjesbaai.jpg",
    photoCredit: "Martin Hols",
    year: "2025-2026",
    location: "Utrecht, Den Haag, Nijmegen & Assen",
    gallery: [
      "/yumyum-one-piece.jpg",
      "/veronica-cheersquad.jpg",
      "/postnl-sinterklaas.jpg"
    ],
    galleryCredits: ["Martin Hols", null, null]
  },
  {
    id: 3,
    slug: "fairspace-doemeemet5d",
    title: "Fairspace #DoeMeeMet5D",
    role: "Eventmanager",
    client: "Fairspace",
    impact: "Een inspirerend slotevent van #DoeMeeMet5D, met als doel grensoverschrijdend en seksueel ongewenst gedrag te herkennen, bespreekbaar te maken en tegen te gaan.",
    description: "Voor de campagne #DoeMeeMet5D van Fairspace nam ik de organisatie van het afsluitende evenement op me. De campagne richt zich op het trainen van omstanders om in te grijpen bij straatintimidatie. Het programma bestond uit een mix van workshops, keynotes, een VR-ervaring en een borrel. Ook Regeringscommissaris Mariëtte Hamer sprak over het belang van optreden tegen grensoverschrijdend gedrag in het openbaar. Ik was verantwoordelijk voor de volledige productie, van drukwerk en locatiekeuze tot het draaiboek en de on-site uitvoering.",
    image: "/fairspace.jpg",
    photoCredit: "Atacan Tutulmazay",
    year: "2025",
    location: "Microlab Rotterdam",
    gallery: [
      "/fairspace-gallery-1.jpg",
      "/fairspace-gallery-2.jpg",
      "/fairspace-gallery-3.jpg"
    ],
    galleryCredits: ["Atacan Tutulmazay", "Atacan Tutulmazay", "Atacan Tutulmazay"]
  },
  {
    id: 18,
    slug: "margriet-libelle-winterfair-2026",
    title: "Margriet & Libelle Winterfair 2026",
    role: "Backstage- & Stagemanager",
    client: "DPG Media",
    impact: "Acht dagen het hoofdpodium, met optredens van onder andere Edsilia Rombley, Roxanne Hazes, John de Bever en Justin de Wildt.",
    description: "Voor DPG Media was ik acht dagen lang backstage- en stagemanager van het Theater, het hoofdpodium van de Margriet & Libelle Winterfair in de Brabanthallen. Ik was het aanspreekpunt backstage: artiesten en gasten naar het podium brengen en weer ophalen, en via de portofoon schakelen met de techniek, zodat elk programmaonderdeel op tijd begon. Op het programma stonden modeshows, bingo's, weggeefacties en optredens van onder andere Edsilia Rombley, Roxanne Hazes, John de Bever en Justin de Wildt. Acht dagen vol afwisseling, en dat was een feest!",
    image: "/winterfair.jpg",
    year: "2026",
    location: "Brabanthallen 's-Hertogenbosch",
    gallery: [
      "/winterfair-gallery-1.jpg",
      "/winterfair-gallery-2.jpg",
      "/winterfair-gallery-3.jpg"
    ]
  },
  {
    id: 16,
    slug: "indische-buurt-run-2026",
    title: "Indische Buurt Run 2026",
    role: "Projectleider / Eventmanager",
    client: "Stichting Diversiteitsland",
    impact: "Grootschalig hardloopevenement voor 400 enthousiaste deelnemers, met aanvullende kinderactiviteiten en horeca in Amsterdam-oost.",
    description: "Op 24 mei vond de vijfde editie van de Indische Buurt Run plaats in en rondom het Flevopark in Amsterdam. Ik mocht als projectleider de teams aansturen, partners binnenhalen en het hele evenement van begin tot eind begeleiden. Dat in 8 weken. Het resultaat: 400 deelnemers, nog veel meer bezoekers, sterke partnerships met lokale horeca en verhuur, en heel veel blije gezichten.",
    image: "/indische-buurt-run-2026.jpg",
    year: "2026",
    location: "Flevopark Amsterdam",
    gallery: []
  },
  {
    id: 2,
    slug: "discovereu-learning-cycle",
    title: "DiscoverEU Learning Cycle",
    role: "Producer",
    client: "Bureau Spruit / NJI",
    impact: "Tweejaarlijkse meet-ups, een interactieve kick-off en een afterparty voor jongeren die met een Interrail-pas Europa induiken.",
    description: "Jaarlijks organiseren we meet-up's voor Europese jongeren die een interrail pas hebben gewonnen. Het doel is om een community-gevoel te creëren en reizigers te inspireren. Buiten de meet-up's is er ook elk jaar een kick-off en afterparty voor de Nederlandse reizigers. Ik ben verantwoordelijk voor de logistieke planning, afstemming met locaties en on-site coördinatie van deze evenementen.",
    image: "/discovereu.jpg",
    year: "2024-heden",
    location: "Diverse locaties NL",
    gallery: [
      "/deu-gallery-1.jpg",
      "/deu-gallery-2.jpg",
      "/deu-gallery-3.jpg"
    ]
  },
  {
    id: 17,
    slug: "amsterdam-business-forum-pre-event",
    title: "Amsterdam Business Forum — Pre-event",
    role: "Eventmanager",
    client: "DenkProducties",
    impact: "Een pre-event met spreker en 5-gangen walking dinner in de SKYY Bar van WestCord Fashion Hotel Amsterdam, de avond voor het Amsterdam Business Forum.",
    description: "Een deel van de bezoekers van het Amsterdam Business Forum overnacht in WestCord Fashion Hotel Amsterdam. Voor hen organiseerden we de avond ervoor een pre-event in de SKYY Bar: een inhoudelijk moment met een spreker, gevolgd door een 5-gangen walking dinner. Voor nieuwe opdrachtgever DenkProducties deed ik als eventmanager zowel de voorbereiding als de uitvoering, van de afstemming met hotel en spreker tot de briefing, de techniek en de regie op de avond zelf.",
    image: "/amsterdam-business-forum-pre-event.jpg",
    year: "2026",
    location: "WestCord Fashion Hotel Amsterdam",
    gallery: []
  },
  {
    id: 16,
    slug: "nationale-viering-bevrijding",
    title: "Nationale Viering van de Bevrijding",
    role: "Showcontent & Assistent Stagemanager",
    client: "The Groundbreakers",
    impact: "Een bijzondere viering met de traditionele 5-mei lezing en optredens voor 380 genodigden, waaronder minister-president Rob Jetten.",
    description: "In opdracht van The Groundbreakers stuurde ik in de voorbereiding de showcontent aan: in korte tijd alle elementen bij elkaar brengen tot één samenhangend programma. Op de repetitie- en showdag was ik als assistent stagemanager verantwoordelijk voor de uitvoering achter de schermen, zodat alles precies zo samenkwam als bedacht. Op het programma stonden de traditionele 5-mei lezing door Splinter Chabot, presentatie van Brecht van Hulten, en optredens van Gary \"Duimalot\" Gravenbeek, Lakshmi Swami Persaud en Young Jazz Society. Onder de 380 genodigden bevond zich onder andere minister-president Rob Jetten.",
    image: "/nationale-viering-bevrijding.jpg",
    photoCredit: "Caitlin Sloot",
    year: "2026",
    location: "Domkerk Utrecht",
    gallery: []
  },
  {
    id: 4,
    slug: "the-paper-kites-tourcoordinatie",
    title: "The Paper Kites — Tourtransport coördinator",
    role: "Tourtransport coördinator",
    client: "410 MGMT Co.",
    impact: "Volledige coördinatie van het transport voor de Australische indie-folk band The Paper Kites tijdens hun bezoek aan Amsterdam.",
    description: "Toen er op korte termijn transport nodig was voor de gear van de Australische band The Paper Kites, schakelde WE THE CROWD direct. Ik coördineerde een chauffeur en busje en zorgde ervoor dat alle apparatuur en bagage soepel tussen het hotel, het Amsterdamse Bostheater en het vliegveld werd vervoerd.",
    image: "/paper-kites-cover.jpg",
    year: "2025",
    location: "Amsterdam",
    gallery: []
  },
  {
    id: 9,
    slug: "oud-en-nieuw-utrecht",
    title: "Oud & Nieuw Utrecht",
    role: "Artiestenbegeleider",
    client: "The Groundbreakers",
    impact: "Begeleiding van sprekers en artiesten tijdens twee shows op Domplein Utrecht op oudjaarsdag.",
    description: "In opdracht van The Groundbreakers was ik op oudjaarsdag verantwoordelijk voor de begeleiding van sprekers en artiesten. Met twee shows op één dag was het een druk en gevarieerd programma, waarin ik onder andere Andries Tunru, World of Afro, Brassa, Motie van Wantrouwen, The Recipe en Tom Strik begeleidde.",
    image: "/oud-nieuw-utrecht.jpg",
    photoCredit: "Caitlin Sloot",
    year: "2025",
    location: "Domplein Utrecht",
    gallery: [
      "/oud-nieuw-gallery-1.jpg",
      "/oud-nieuw-gallery-2.jpg",
      "/oud-nieuw-gallery-3.jpg"
    ],
    galleryCredits: ["The Arrows", null, null]
  },
  {
    id: 10,
    slug: "theatertour-rauw",
    title: "Theatertour RAUW",
    role: "Showcaller",
    client: "Stichting Go and Tell",
    impact: "Showcalling tijdens zes theatervoorstellingen van David de Vos, auteur van het boek Rauw.",
    description: "Voor David de Vos, auteur van het veelbesproken boek Rauw, mocht ik als showcaller tijdens zes theatervoorstellingen de regie voeren. Ik stuurde licht, geluid en video aan en zorgde samen met het team voor een zo soepel mogelijke voorstelling. De show in Veenendaal werd bovendien live geregistreerd.",
    image: "/theatertour-rauw.jpg",
    year: "2024",
    location: "Almelo, Hoorn, Veenendaal, Drachten, Nunspeet & Hoogeveen",
    gallery: [
      "/rauw-gallery-1.jpg",
      "/rauw-gallery-2.jpg",
      "/rauw-gallery-3.jpg"
    ]
  },
  {
    id: 11,
    slug: "crown-events",
    title: "Crown Events",
    role: "Artiestenbegeleider & Stagemanager",
    client: "Oneticketleft",
    impact: "Artiestenbegeleiding en stagemanagement voor een event met meer dan 1600 bezoekers en zes acts.",
    description: "Crown Events is een evenement met meer dan 1600 bezoekers en een line-up van zes artiesten, bands en dansers. Als eindverantwoordelijke voor de artiestenbegeleiding heb ik ervoor gezorgd dat alles soepel verliep voor de optredende artiesten. Van soundchecks tot timings, en van technische checks tot het uiteindelijke stagemanagement.",
    image: "/crown-events.jpg",
    photoCredit: "Vineyard Pictures",
    year: "2025",
    location: "Hardinxveld",
    gallery: [
      "/crown-gallery-1.jpg",
      "/crown-gallery-2.jpg",
      "/crown-gallery-3.jpg"
    ],
    galleryCredits: ["Vineyard Pictures", null, "Vineyard Pictures"]
  },
  {
    id: 12,
    slug: "tot-heil-des-volks-kerst",
    title: "Tot Heil des Volks Kerst",
    role: "Uitvoerend Producer",
    client: "Tot Heil des Volks",
    impact: "Een mooie kerstviering in een volle Noorderkerk in Amsterdam.",
    description: "Als uitvoerend producer was ik verantwoordelijk voor een vlotte opbouw, de juiste zaalopstelling, het begeleiden van soundchecks en de afstemming met alle betrokken partijen, zoals techniek, sprekers en muzikanten. Dit alles leidde tot een mooie kerstviering in een volle Noorderkerk.",
    image: "/tot-heil-kerst.jpg",
    year: "2025",
    location: "Amsterdam",
    gallery: []
  },
  {
    id: 13,
    slug: "che70-festival",
    title: "CHE70 Festival",
    role: "Artiestenbegeleider",
    client: "ONETICKETLEFT / CHE",
    impact: "Een groots jubileum voor 2.000 studenten en alumni van het CHE om het 70-jarig jubileum te vieren van de Hogeschool.",
    description: "Tijdens de viering van het jubileum van de Christelijk Hogeschool Ede was ik verantwoordelijk voor de begeleiding van verschillende artiesten. Bezoekers konden zowel binnen als buiten luisteren naar optredens en genieten van cabaretiers en andere acts.",
    image: "/che70-festival.jpg",
    year: "2024",
    location: "Ede",
    gallery: []
  },
  {
    id: 14,
    slug: "hour-of-power-live-2024",
    title: "Hour of Power Live",
    role: "Stagemanager",
    client: "Hour of Power",
    impact: "Uitverkochte tourshows in 2024 en 2026 met optredens van onder andere het ZA-EL Gospel Choir en Adem Project.",
    description: "In 2024 en 2026 reisde ik mee als stagemanager van de Hour of Power Live tour, met uitverkochte shows van Groningen en Barneveld tot Veenendaal en Leeuwarden. Op het programma stonden onder andere het ZA-EL Gospel Choir en Adem Project. Mijn rol: ervoor zorgen dat elke artiest op het juiste moment op de juiste plek stond, dat overgangen soepel verliepen en dat het publiek niets merkte van de georganiseerde chaos achter het podium.",
    image: "/hour-of-power-2024.jpg",
    year: "2024 & 2026",
    location: "Groningen, Barneveld, Utrecht, Veenendaal & Leeuwarden",
    gallery: []
  },
  {
    id: 15,
    slug: "24-uurs-corporate-event",
    title: "24-Uurs evenement — Corporate Event",
    role: "Stagemanager",
    client: "IDTV+",
    impact: "Dit jaarlijks terugkerende evenement in Hotel Huis ter Duin bracht medewerkers van een Big Four-organisatie samen voor twee dagen vol inspiratie en verbinding.",
    description: "In mijn rol als stagemanager was ik twee dagen lang het aanspreekpunt voor de vele (internationale) sprekers. In nauwe samenwerking met de showcaller zorgde ik ervoor dat het programma soepel en volgens planning verliep.",
    image: "/24uur-corporate-event.jpg",
    year: "2023",
    location: "Grand Hotel Huis ter Duin",
    gallery: []
  }
];
