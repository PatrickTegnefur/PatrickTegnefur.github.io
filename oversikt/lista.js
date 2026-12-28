/* Alla verktyg på översikten.
   Nytt verktyg: lägg till en rad i rätt grupp.
     namn, kort   det som syns på raden
     repo         repots namn på GitHub, stavat exakt som i adressen
     mapp         mappen i repot (utelämnas om verktyget ligger i roten)
     ersatt       bara i gruppen Äldre versioner: namnet på det som används i stället
   Byter du domän ändras bara raden BAS. */
const BAS = 'https://patricktegnefur.github.io/';
const GITHUB = 'https://github.com/PatrickTegnefur/';

/* Repon som samlar flera verktyg och har ett eget kort överst. */
const SAMLINGAR = [
  { namn: 'Lärarverktyg', repo: 'lararverktyg', ikon: 'bankar', farg: 'bla', kort: 'Klasslistor, placering och namn' },
  { namn: 'Matteverktyg', repo: 'matteverktyg', ikon: 'kalender', farg: 'orange', kort: 'Uppgifter, arbetsblad och planering' },
  { namn: 'ADlas', repo: 'adlas', ikon: 'karta', farg: 'lila', kort: 'Kartövningar i geografi' },
  { namn: 'pluggAD', repo: 'pluggad', ikon: 'korsord', farg: 'lila', kort: 'Flashcards, quiz och korsord' },
  { namn: 'PPTools', repo: 'PPTools', ikon: 'lada', farg: 'bla', kort: 'Verktygsbanken' }
];

/* Repon som rymmer flera sidor men inte har något kort. Alla övriga repon räknas som fristående. */
const FLERA_SIDOR = ['PTMatte', 'Matte'];

const GRUPPER = [
  { namn: 'Klassrummet', verktyg: [
    { namn: 'Klasslistor', kort: 'Lägg in klassen en gång', repo: 'lararverktyg', mapp: 'klasser/' },
    { namn: 'Placering', kort: 'Sal, regler, närvaro och utskrift', repo: 'lararverktyg', mapp: 'placering/' },
    { namn: 'Namnplockare', kort: 'Dra en slumpmässig elev', repo: 'lararverktyg', mapp: 'namn/' },
    { namn: 'Slumpa grupper', kort: 'Blandade nivåer, liknande nivåer eller ren slump', repo: 'lararverktyg', mapp: 'grupper/' },
    { namn: 'Klasstimer', kort: 'En tid eller flera delar, i litet fönster', repo: 'lararverktyg', mapp: 'klasstimer/' },
    { namn: 'Brain break', kort: 'Tre korta tävlingar på 2 till 4 minuter', repo: 'lararverktyg', mapp: 'paus/' },
    { namn: 'Kluringen', kort: 'En klurig uppgift med ledtrådar, en i taget', repo: 'matteverktyg', mapp: 'kluringar/' },
    { namn: 'Tärning', kort: 'Tärning i 3D', repo: 'PPTools', mapp: 'dice/' },
    { namn: 'Miniräknare', kort: 'Stor för tavlan', repo: 'lararverktyg', mapp: 'miniraknare/' }
  ] },
  { namn: 'Planering och arbetsblad', verktyg: [
    { namn: 'Grovplanering', kort: 'Arbetsområden på klassernas lektioner', repo: 'matteverktyg', mapp: 'kalender/' },
    { namn: 'Planering', kort: 'Lärandemål och återkomster', repo: 'matteverktyg', mapp: 'planering/' },
    { namn: 'Startuppgifter och exit-tickets', kort: 'Uppgifter till tavlan, bildspelet eller papper', repo: 'matteverktyg', mapp: 'uppgifter/' },
    { namn: 'Arbetsblad', kort: 'Lösta exempel, rutinuppgifter och textproblem', repo: 'matteverktyg', mapp: 'arbetsblad/' },
    { namn: 'Uppgiftsbanken', kort: 'Bygg arbetsblad av färdiga uppgifter', repo: 'PT_Arbetsblad' },
    { namn: 'Räkneträning', kort: 'Arbetsblad på papper eller skärm', repo: 'PPTools', mapp: 'arbetsblad/8tal/' },
    { namn: 'Checklistor', kort: 'Skriv ut checklistor till eleverna', repo: 'PPTools', mapp: 'checklista.html' }
  ] },
  { namn: 'Begrepp, språk och geografi', verktyg: [
    { namn: 'Flashcards', kort: 'Egna kortlekar, dela och skriv ut', repo: 'PT_FLashcards' },
    { namn: 'Glosträning', kort: 'Fem språk', repo: 'glosor' },
    { namn: 'Kartprojektioner', kort: 'Jämför kartor av jordklotet', repo: 'adlas', mapp: 'kartprojektioner/' }
  ] },
  { namn: 'Taluppfattning', verktyg: [
    { namn: 'Uppställningar', kort: 'De fyra räknesätten, en siffra i taget', repo: 'matteverktyg', mapp: 'uppstallningar/' },
    { namn: 'Tallinje', kort: 'Negativa tal på tallinjen', repo: 'PPTools', mapp: 'numberline/addsub/' },
    { namn: 'Laddade kulor, plus och minus', kort: 'Negativa tal med laddningsmodellen', repo: 'PPTools', mapp: 'laddningsmodell/additionsubtraktion/' },
    { namn: 'Laddade kulor, gånger', kort: 'Multiplikation med negativa tal', repo: 'PPTools', mapp: 'laddningsmodell/multiplikationdivision/' },
    { namn: 'Trippmätaren', kort: 'Gånger och delat med 10, 100 och 1 000', repo: 'lararverktyg', mapp: 'trippmatare/' },
    { namn: 'Tiobasmaterial', kort: 'Bygg tal med block, växla tio mot en', repo: 'matteverktyg', mapp: 'tiobas/' },
    { namn: 'Multiplikationsruta', kort: 'Träna gångertabellen', repo: 'PPTools', mapp: 'multiply/' },
    { namn: 'Räkneregler', kort: 'Välj vad som ska räknas först, även med x', repo: 'matteverktyg', mapp: 'rakneregler/' },
    { namn: 'Prioriteringsregler', kort: 'Föregångaren, har även bråk och negativa tal', repo: 'Prioriteringsregler' }
  ] },
  { namn: 'Bråk och procent', verktyg: [
    { namn: 'Bråktavlan', kort: 'Se vilka bråk som är lika stora', repo: 'matteverktyg', mapp: 'braktavla/' },
    { namn: 'Bråkbrickor', kort: 'Bygg, jämför och addera bråk med brickor', repo: 'matteverktyg', mapp: 'brakbrickor/' },
    { namn: 'Bråkjämföraren', kort: 'Strategier för att jämföra bråk', repo: 'jamfora-brak' },
    { namn: '100-rutan', kort: 'Bråk, decimaltal och procent', repo: 'PPTools', mapp: 'procentruta/' },
    { namn: 'DAH-ruta', kort: 'Delen, andelen och det hela', repo: 'PPTools', mapp: 'dah/' },
    { namn: 'Bråk, åk 7', kort: 'Fem genomgångar', repo: 'PTMatte', mapp: 'ak7/7-5-brak/' },
    { namn: 'Procent 1, åk 7', kort: 'Procent som språk', repo: 'PTMatte', mapp: 'ak7/7-6-procent/procent1.html' },
    { namn: 'Procent 2, åk 7', kort: 'Beräkna delen', repo: 'PTMatte', mapp: 'ak7/7-6-procent/procent2.html' }
  ] },
  { namn: 'Algebra och samband', verktyg: [
    { namn: 'Balansmetoden', kort: 'Lös ekvationer, samma sak i båda led', repo: 'matteverktyg', mapp: 'balansmetoden/' },
    { namn: 'Balansmetoden, äldre', kort: 'Har även tävling och lösning på papper', repo: 'algebra_balansmetoden' },
    { namn: 'Förenkla uttryck', kort: 'Åtta nivåer', repo: 'forenkla_algebraiska_uttryck' },
    { namn: 'Talföljder och mönster', kort: 'Hitta mönstret och formeln', repo: 'algebra_Monster' },
    { namn: 'Koordinatsystem', kort: 'Punkter, koordinater och avstånd', repo: 'Koordinatsystem' },
    { namn: 'Räta linjen', kort: 'Rita y = kx + m', repo: 'samband_rata_linjer' }
  ] },
  { namn: 'Geometri', verktyg: [
    { namn: 'Geometri', kort: 'Sammanfattning åk 8', repo: 'PPTools', mapp: 'geometri26/' },
    { namn: 'Geometriska kroppar', kort: '3D-figurer och begränsningsarea', repo: 'PPTools', mapp: '3dfigurer/' },
    { namn: 'Matematikfigurer', kort: 'Rita figurer och kroppar till prov och bildspel', repo: 'matteverktyg', mapp: 'figurer/' }
  ] }
];

const ALDRE = [
  { namn: 'Namnplockare', repo: 'PPTools', mapp: 'randname/', ersatt: 'Namnplockare i Lärarverktyg' },
  { namn: 'Klassrumsplacering', repo: 'PPTools', mapp: 'randname/seatingplan/', ersatt: 'Placering i Lärarverktyg' },
  { namn: 'Miniräknare', repo: 'PPTools', mapp: 'calculator/', ersatt: 'Miniräknare i Lärarverktyg' },
  { namn: 'Positionssystemet', repo: 'PPTools', mapp: 'odometer/', ersatt: 'Trippmätaren i Lärarverktyg' },
  { namn: 'Klasstimer', repo: 'PPTools', mapp: 'timetimer/', ersatt: 'Klasstimer i Lärarverktyg' },
  { namn: 'Bråktavla', repo: 'PPTools', mapp: 'brickwall/', ersatt: 'Bråktavlan i Matteverktyg' },
  { namn: 'Bråkbrickor', repo: 'PPTools', mapp: 'fractiles/', ersatt: 'Bråkbrickor i Matteverktyg' },
  { namn: 'Rita figurer', repo: 'PPTools', mapp: 'ritafigurer/2dfigurer/', ersatt: 'Matematikfigurer i Matteverktyg' },
  { namn: 'Rita sammansatta figurer', repo: 'PPTools', mapp: 'ritafigurer/sammansatta2d/', ersatt: 'Matematikfigurer i Matteverktyg' },
  { namn: 'Rita sammansatta kroppar', repo: 'PPTools', mapp: 'ritafigurer/sammansatta3d/', ersatt: 'Matematikfigurer i Matteverktyg' },
  { namn: 'AD-wall', repo: 'PPTools', mapp: 'korsord/', ersatt: 'pluggAD' },
  { namn: 'Korsordsbyggaren', repo: 'AD_Korsord', ersatt: 'pluggAD' },
  { namn: 'Flashcards', repo: 'PPTools', mapp: 'flashcards/', ersatt: 'Flashcards i PT_FLashcards' },
  { namn: 'AD Flashcards', repo: 'AD_FLASHCARDS', ersatt: 'Flashcards i PT_FLashcards' },
  { namn: 'Uppgiftsbanken', repo: 'PT_worksheets', ersatt: 'Uppgiftsbanken i PT_Arbetsblad' },
  { namn: 'Prioriteringsregler', repo: 'algebra_prioriteringsregler', ersatt: 'Räkneregler' },
  { namn: '100-rutan', repo: '100ruta', ersatt: '100-rutan i PPTools' },
  { namn: 'Geometri 1.0', repo: 'PPTools', mapp: 'geometri_8/', ersatt: 'Geometri i PPTools' },
  { namn: 'Geometri 8', repo: 'geometri8', ersatt: 'Geometri i PPTools' },
  { namn: 'PT Matematik', repo: 'PTMatte', ersatt: 'den nya matematiksidan, när den är klar' },
  { namn: 'PT Matematik, kopia', repo: 'Matte', ersatt: 'den nya matematiksidan, när den är klar' },
  { namn: 'Algebra, länksida', repo: 'PT_Matematik', ersatt: 'den här översikten' }
];

/* Samma ikonstil som i Lärarverktyg: bläcklinjer och en ljus fyllning (klassen y). */
const IKONER = {
  bankar: '<path d="M14 7h20"/><rect class="y" x="5" y="15" width="17" height="10" rx="2"/><rect class="y" x="26" y="15" width="17" height="10" rx="2"/><rect class="y" x="5" y="32" width="17" height="10" rx="2"/><rect class="y" x="26" y="32" width="17" height="10" rx="2"/>',
  kalender: '<rect class="y" x="6" y="9" width="36" height="33" rx="4"/><path d="M6 19h36M15 5v8M33 5v8M14 27h6M28 27h6M14 34h6"/>',
  karta: '<path class="y" d="M5 13l12-5 14 5 12-5v28l-12 5-14-5-12 5z"/><path d="M17 8v28M31 13v28"/>',
  korsord: '<path class="y" d="M17 5h14v38H17z"/><path class="y" d="M5 17h38v14H5z"/><path d="M17 17h14v14H17z"/>',
  lada: '<path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4"/><rect class="y" x="5" y="15" width="38" height="26" rx="4"/><path d="M5 26h14M29 26h14"/><rect x="19" y="22" width="10" height="8" rx="2"/>'
};
