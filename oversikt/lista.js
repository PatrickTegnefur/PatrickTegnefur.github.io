/* Alla verktyg på översikten.
   Nytt verktyg: lägg till en rad i rätt grupp.
     namn, kort   det som syns på raden
     ikon         en ikon i ikoner.js
     kortnamn     står under ikonen när namnet är för långt (\u00AD är ett osynligt ställe där ordet får delas)
     repo         repots namn på GitHub, stavat exakt som i adressen
     mapp         mappen i repot (utelämnas om verktyget ligger i roten)
     ersatt       bara i gruppen Äldre versioner: namnet på det som används i stället
   Byter du domän ändras bara raden BAS. */
const BAS = 'https://patricktegnefur.github.io/';
const GITHUB = 'https://github.com/PatrickTegnefur/';

/* Repon som samlar flera verktyg och har ett eget kort överst. */
const SAMLINGAR = [
  { namn: 'Lärarverktyg', kortnamn: 'Lärar\u00ADverktyg', repo: 'lararverktyg', ikon: 'bankar', farg: 'bla', kort: 'Klasslistor, placering och namn' },
  { namn: 'Matteverktyg', kortnamn: 'Matte\u00ADverktyg', repo: 'matteverktyg', ikon: 'matte', farg: 'lila', kort: 'Uppgifter, arbetsblad och planering' },
  { namn: 'ADlas', repo: 'adlas', ikon: 'karta', farg: 'teal', kort: 'Kartövningar i geografi' },
  { namn: 'pluggAD', repo: 'pluggad', ikon: 'kort', farg: 'gul', kort: 'Flashcards, quiz och korsord' },
  { namn: 'PPTools', repo: 'PPTools', ikon: 'lada', farg: 'orange', kort: 'Verktygsbanken' }
];

/* Repon som rymmer flera sidor men inte har något kort. Alla övriga repon räknas som fristående. */
const FLERA_SIDOR = ['PTMatte', 'Matte'];

/* Varje grupp är en mapp på hemskärmen. mapp är ett kortare namn under mappen. */
const GRUPPER = [
  { id: 'klassrum', namn: 'Klassrummet', farg: 'bla', verktyg: [
    { namn: 'Klasslistor', ikon: 'lista', kort: 'Lägg in klassen en gång', repo: 'lararverktyg', mapp: 'klasser/' },
    { namn: 'Placering', ikon: 'bankar', kort: 'Sal, regler, närvaro och utskrift', repo: 'lararverktyg', mapp: 'placering/' },
    { namn: 'Namnplockare', kortnamn: 'Namn\u00ADplockare', ikon: 'burk', kort: 'Dra en slumpmässig elev', repo: 'lararverktyg', mapp: 'namn/' },
    { namn: 'Slumpa grupper', ikon: 'grupper', kort: 'Blandade nivåer, liknande nivåer eller ren slump', repo: 'lararverktyg', mapp: 'grupper/' },
    { namn: 'Klasstimer', ikon: 'timer', kort: 'En tid eller flera delar, i litet fönster', repo: 'lararverktyg', mapp: 'klasstimer/' },
    { namn: 'Brain break', ikon: 'paus', kort: 'Tre korta tävlingar på 2 till 4 minuter', repo: 'lararverktyg', mapp: 'paus/' },
    { namn: 'Kluringen', ikon: 'kluring', kort: 'En klurig uppgift med ledtrådar, en i taget', repo: 'matteverktyg', mapp: 'kluringar/' },
    { namn: 'Tärning', ikon: 'tarning', kort: 'Tärning i 3D', repo: 'PPTools', mapp: 'dice/' },
    { namn: 'Miniräknare', ikon: 'raknare', kort: 'Stor för tavlan', repo: 'lararverktyg', mapp: 'miniraknare/' }
  ] },
  { id: 'spel', namn: 'Spel', farg: 'bla', verktyg: [
    { namn: 'Algebraloppet', kortnamn: 'Algebra\u00ADloppet', ikon: 'loppet', kort: 'Spel för två, på skärm eller utskrivet', repo: 'matteverktyg', mapp: 'algebraloppet/' },
    { namn: 'Närmast 1000', ikon: 'narmast', kort: 'Placera tärningens siffror, för klassen eller i par', repo: 'matteverktyg', mapp: 'narmast/' },
    { namn: 'Fyra i rad', ikon: 'fyra', kort: 'Hitta faktorerna som ger rutans produkt', repo: 'matteverktyg', mapp: 'fyra/' },
    { namn: 'Pricka talet', ikon: 'pricka', kort: 'Placera tal på tallinjen och slå ditt rekord', repo: 'matteverktyg', mapp: 'pricka/' },
    { namn: 'Sänka skepp', ikon: 'skepp', kort: 'Skjut med koordinater på varsin dator', repo: 'matteverktyg', mapp: 'skepp/' },
    { namn: 'Erövra ön', ikon: 'on', kort: 'Rita rektanglar och ta mest mark', repo: 'matteverktyg', mapp: 'on/' },
    { namn: 'Greedy Pig', ikon: 'gris', kort: 'Kasta eller stanna, för klassen eller två', repo: 'matteverktyg', mapp: 'gris/' },
    { namn: 'Dragkampen', ikon: 'drag', kort: 'Negativa tal på tallinjen, två och två', repo: 'matteverktyg', mapp: 'drag/' },
    { namn: 'Bygg muren', ikon: 'mur', kort: 'Lägg bråk som blir exakt en hel', repo: 'matteverktyg', mapp: 'mur/' },
    { namn: 'Prisjakten', ikon: 'pris', kort: 'Överslag, rabatter och andelar, gissa närmast', repo: 'matteverktyg', mapp: 'pris/' },
    { namn: 'Rekordjakten', ikon: 'rekord', kort: 'Tjugo uppgifter i huvudet mot ditt eget rekord', repo: 'matteverktyg', mapp: 'rekord/' },
    { namn: 'Basketduellen', kortnamn: 'Basket\u00ADduellen', ikon: 'basket', kort: 'Räkna, skjut och hitta felet som domare', repo: 'matteverktyg', mapp: 'basket/' },
    { namn: 'Tjugofyra', ikon: 'tjugofyraspel', kort: 'Fyra tal och fyra räknesätt blir exakt 24', repo: 'matteverktyg', mapp: 'tjugofyra/' },
    { namn: 'Högst vinner', ikon: 'hogstspel', kort: 'Dra kort och bygg största bråket eller potensen', repo: 'matteverktyg', mapp: 'hogst/' },
    { namn: 'Sista stenen', ikon: 'stenenspel', kort: 'Strategispel, hitta knepet som alltid vinner', repo: 'matteverktyg', mapp: 'stenen/' },
    { namn: 'Linjeförsvaret', kortnamn: 'Linje\u00ADförsvaret', ikon: 'linjenspel', kort: 'Stoppa monster med y = kx + m', repo: 'matteverktyg', mapp: 'linjen/' },
    { namn: 'Minigolfen', kortnamn: 'Mini\u00ADgolfen', ikon: 'golfspel', kort: 'Räkna ut vinkeln så att bollen studsar i hål', repo: 'matteverktyg', mapp: 'golf/' },
    { namn: 'Matvagnen', ikon: 'matspel', kort: 'Recept, enheter, procent och vinst', repo: 'matteverktyg', mapp: 'mat/' },
    { namn: 'Tågledaren', kortnamn: 'Tåg\u00ADledaren', ikon: 'tagspel', kort: 'Sträcka, tid och fart, få tågen att mötas', repo: 'matteverktyg', mapp: 'tag/' }
  ] },
  { id: 'planering', namn: 'Planering och arbetsblad', mapp: 'Planering', farg: 'orange', verktyg: [
    { namn: 'Grovplanering', kortnamn: 'Grov\u00ADplanering', ikon: 'kalender', kort: 'Arbetsområden på klassernas lektioner', repo: 'matteverktyg', mapp: 'kalender/' },
    { namn: 'Planering', ikon: 'trappa', kort: 'Lärandemål och återkomster', repo: 'matteverktyg', mapp: 'planering/' },
    { namn: 'Startuppgifter och exit-tickets', kortnamn: 'Start\u00ADuppgifter', ikon: 'start', kort: 'Uppgifter till tavlan, bildspelet eller papper', repo: 'matteverktyg', mapp: 'uppgifter/' },
    { namn: 'Arbetsblad', ikon: 'blad', kort: 'Lösta exempel, rutinuppgifter och textproblem', repo: 'matteverktyg', mapp: 'arbetsblad/' },
    { namn: 'Uppgiftsbanken', kortnamn: 'Uppgifts\u00ADbanken', ikon: 'bank', kort: 'Bygg arbetsblad av färdiga uppgifter', repo: 'PT_Arbetsblad' },
    { namn: 'Räkneträning', ikon: 'penna', kort: 'Arbetsblad på papper eller skärm', repo: 'PPTools', mapp: 'arbetsblad/8tal/' },
    { namn: 'Checklistor', ikon: 'check', kort: 'Skriv ut checklistor till eleverna', repo: 'PPTools', mapp: 'checklista.html' }
  ] },
  { id: 'sprak', namn: 'Begrepp, språk och geografi', mapp: 'Språk och geografi', farg: 'lila', verktyg: [
    { namn: 'Flashcards', ikon: 'kort', kort: 'Egna kortlekar, dela och skriv ut', repo: 'PT_FLashcards' },
    { namn: 'Glosträning', ikon: 'pratbubbla', kort: 'Fem språk', repo: 'glosor' },
    { namn: 'Kartprojektioner', kortnamn: 'Projektioner', ikon: 'glob', kort: 'Jämför kartor av jordklotet', repo: 'adlas', mapp: 'kartprojektioner/' }
  ] },
  { id: 'tal', namn: 'Taluppfattning', farg: 'teal', verktyg: [
    { namn: 'Uppställningar', kortnamn: 'Uppställ\u00ADningar', ikon: 'uppstallning', kort: 'De fyra räknesätten, en siffra i taget', repo: 'matteverktyg', mapp: 'uppstallningar/' },
    { namn: 'Flera sätt att räkna', kortnamn: 'Flera sätt', ikon: 'flerasatt', kort: 'Jämför metoder, med heltal och decimaltal', repo: 'matteverktyg', mapp: 'flera-satt/' },
    { namn: 'Tallinje', ikon: 'tallinje', kort: 'Negativa tal på tallinjen', repo: 'PPTools', mapp: 'numberline/addsub/' },
    { namn: 'Laddade kulor, plus och minus', kortnamn: 'Kulor, plus och minus', ikon: 'kulor', kort: 'Negativa tal med laddningsmodellen', repo: 'PPTools', mapp: 'laddningsmodell/additionsubtraktion/' },
    { namn: 'Laddade kulor, gånger', kortnamn: 'Kulor, gånger', ikon: 'kulorg', kort: 'Multiplikation med negativa tal', repo: 'PPTools', mapp: 'laddningsmodell/multiplikationdivision/' },
    { namn: 'Trippmätaren', kortnamn: 'Tripp\u00ADmätaren', ikon: 'matare', kort: 'Gånger och delat med 10, 100 och 1 000', repo: 'matteverktyg', mapp: 'trippmatare/' },
    { namn: 'Tiobasmaterial', kortnamn: 'Tiobas\u00ADmaterial', ikon: 'tiobas', kort: 'Bygg tal med block, växla tio mot en', repo: 'matteverktyg', mapp: 'tiobas/' },
    { namn: 'Räkneregler', ikon: 'regler', kort: 'Välj vad som ska räknas först, även med x', repo: 'matteverktyg', mapp: 'rakneregler/' },
    { namn: 'Huvudräkning', kortnamn: 'Huvud\u00ADräkning', ikon: 'huvudrakning', kort: 'Addition och subtraktion tills det sitter, med knep', repo: 'matteverktyg', mapp: 'huvudrakning/' },
    { namn: 'Kvadrater och rötter', ikon: 'kvadrater', kort: 'Från 1² till 15², rötter och decimaltal', repo: 'matteverktyg', mapp: 'kvadrater/' },
    { namn: 'Delbarhet och primtal', kortnamn: 'Delbarhet', ikon: 'delbarhet', kort: 'Regler, primtal och gemensam nämnare', repo: 'matteverktyg', mapp: 'delbarhet/' },
    { namn: 'Enheter', ikon: 'enheter', kort: 'Längd, massa, volym, tid, fart och area', repo: 'matteverktyg', mapp: 'enheter/' },
    { namn: 'Prioriteringsregler', kortnamn: 'Prioriterings\u00ADregler', ikon: 'ordning', kort: 'Föregångaren, har även bråk och negativa tal', repo: 'Prioriteringsregler' }
  ] },
  { id: 'brak', namn: 'Bråk och procent', farg: 'gul', verktyg: [
    { namn: 'Multiplikationstabellen', kortnamn: 'Gånger\u00ADtabellen', ikon: 'gangertabell', kort: 'Öva på just de tal du behöver, med knep', repo: 'matteverktyg', mapp: 'multiplikation/' },
    { namn: 'Bråk, decimaltal och procent', kortnamn: 'Bråk och procent', ikon: 'omvandla', kort: 'Öva tills omvandlingarna sitter, med bilder', repo: 'matteverktyg', mapp: 'omvandla/' },
    { namn: 'Räkna med bråk', ikon: 'brakrakning', kort: 'De fyra räknesätten med bråk, ett steg i taget', repo: 'matteverktyg', mapp: 'brakrakning/' },
    { namn: 'Bråktavlan', ikon: 'braktavla', kort: 'Se vilka bråk som är lika stora', repo: 'matteverktyg', mapp: 'braktavla/' },
    { namn: 'Bråkbrickor', ikon: 'brickor', kort: 'Bygg, jämför och addera bråk med brickor', repo: 'matteverktyg', mapp: 'brakbrickor/' },
    { namn: 'Bråkjämföraren', kortnamn: 'Bråk\u00ADjämföraren', ikon: 'jamfor', kort: 'Strategier för att jämföra bråk', repo: 'jamfora-brak' },
    { namn: '100-rutan', ikon: 'hundra', kort: 'Bråk, decimaltal och procent', repo: 'PPTools', mapp: 'procentruta/' },
    { namn: 'DAH-ruta', ikon: 'dah', kort: 'Delen, andelen och det hela', repo: 'PPTools', mapp: 'dah/' },
    { namn: 'Bråk, åk 7', ikon: 'paj', kort: 'Fem genomgångar', repo: 'PTMatte', mapp: 'ak7/7-5-brak/' },
    { namn: 'Procent 1, åk 7', ikon: 'procent', kort: 'Procent som språk', repo: 'PTMatte', mapp: 'ak7/7-6-procent/procent1.html' },
    { namn: 'Procent 2, åk 7', ikon: 'procent2', kort: 'Beräkna delen', repo: 'PTMatte', mapp: 'ak7/7-6-procent/procent2.html' }
  ] },
  { id: 'algebra', namn: 'Algebra och samband', mapp: 'Algebra', farg: 'rosa', verktyg: [
    { namn: 'Balansmetoden', kortnamn: 'Balans\u00ADmetoden', ikon: 'vag', kort: 'Lös ekvationer, samma sak i båda led', repo: 'matteverktyg', mapp: 'balansmetoden/' },
    { namn: 'Balansmetoden, äldre', kortnamn: 'Balans, äldre', ikon: 'vag', kort: 'Har även tävling och lösning på papper', repo: 'algebra_balansmetoden' },
    { namn: 'Förenkla uttryck', ikon: 'uttryck', kort: 'Åtta nivåer', repo: 'forenkla_algebraiska_uttryck' },
    { namn: 'Talföljder och mönster', kortnamn: 'Talföljder', ikon: 'monster', kort: 'Hitta mönstret och formeln', repo: 'algebra_Monster' },
    { namn: 'Koordinatsystem', kortnamn: 'Koordinat\u00ADsystem', ikon: 'koordinat', kort: 'Punkter, koordinater och avstånd', repo: 'Koordinatsystem' },
    { namn: 'Räta linjen', ikon: 'linje', kort: 'Rita y = kx + m', repo: 'samband_rata_linjer' }
  ] },
  { id: 'geometri', namn: 'Geometri', farg: 'gra', verktyg: [
    { namn: 'Geometri', ikon: 'former', kort: 'Sammanfattning åk 8', repo: 'PPTools', mapp: 'geometri26/' },
    { namn: 'Geometriska kroppar', kortnamn: 'Kroppar', ikon: 'kub', kort: '3D-figurer och begränsningsarea', repo: 'PPTools', mapp: '3dfigurer/' },
    { namn: 'Matematikfigurer', kortnamn: 'Figurer', ikon: 'figurer', kort: 'Rita figurer och kroppar till prov och bildspel', repo: 'matteverktyg', mapp: 'figurer/' }
  ] },
  { id: 'sannolikhet', namn: 'Sannolikhet', farg: 'orange', verktyg: [
    { namn: 'Slumplabbet', kortnamn: 'Slump\u00ADlabbet', ikon: 'slump', kort: 'Kasta, snurra och dra kulor tusentals gånger', repo: 'matteverktyg', mapp: 'slumplabbet/' },
    { namn: 'Hästkapplöpningen', kortnamn: 'Häst\u00ADkapp\u00ADlöpningen', ikon: 'hast', kort: 'Tolv hästar, två tärningar och alla utfall', repo: 'matteverktyg', mapp: 'slumplabbet/hastar.html' },
    { namn: 'Monty Hall', ikon: 'mugg', kort: 'Stå kvar eller byta, med muggar eller dörrar', repo: 'matteverktyg', mapp: 'slumplabbet/muggar.html' }
  ] }
];

const ALDRE = [
  { namn: 'Namnplockare', repo: 'PPTools', mapp: 'randname/', ersatt: 'Namnplockare i Lärarverktyg' },
  { namn: 'Klassrumsplacering', repo: 'PPTools', mapp: 'randname/seatingplan/', ersatt: 'Placering i Lärarverktyg' },
  { namn: 'Miniräknare', repo: 'PPTools', mapp: 'calculator/', ersatt: 'Miniräknare i Lärarverktyg' },
  { namn: 'Positionssystemet', repo: 'PPTools', mapp: 'odometer/', ersatt: 'Trippmätaren i Matteverktyg' },
  { namn: 'Klasstimer', repo: 'PPTools', mapp: 'timetimer/', ersatt: 'Klasstimer i Lärarverktyg' },
  { namn: 'Bråktavla', repo: 'PPTools', mapp: 'brickwall/', ersatt: 'Bråktavlan i Matteverktyg' },
  { namn: 'Bråkbrickor', repo: 'PPTools', mapp: 'fractiles/', ersatt: 'Bråkbrickor i Matteverktyg' },
  { namn: 'Multiplikationsruta', repo: 'PPTools', mapp: 'multiply/', ersatt: 'Multiplikationstabellen i Matteverktyg' },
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
