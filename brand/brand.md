# Brand & designguide: PT Design 2.0
> Levande dokument för Patrick Tegnefurs undervisningsmaterial (PPTools och Matematikportalen)
> Senast uppdaterad: 2026-12-28 · Ersätter "PT Ljus" från 2026-09-08
>
> **Ändrat 2026-12-28:** samlingssidorna är hemskärmar med appikoner (avsnitt 7c).
>
> **Ändrat 2026-12-27:** alla divisioner skrivs som stående bråk, aldrig med kolon (avsnitt 4).
>
> **Ändrat 2026-12-26:** nytt avsnitt 7b om landningssidor, efter ADlas startsida.
>
> **Ändrat 2026-12-25:** PT-loggan är hemknapp i bannern, skolans fågel byter tema i profilen AD, skolans logga står i sidfoten, temabytet är animerat som bläck och knappar fjädrar (avsnitt 6.1 och 6.10).
>
> **Ändrat 2026-12-22:** sval grå bakgrund i stället för gulvit, bläck i stället för teal på knappar i AD, kort med både kant och skugga, ytstilen `rutat` borttagen.

---

## 1. Vision och syfte

En öppen, välkomnande matematiksajt och verktygsbank för elever i årskurs 7–9 på Alfred Dalinskolan i Huskvarna. Allt ska kännas som en och samma sajt: samma banner, samma färger, samma typsnitt och samma byggklossar, oavsett om det är ett klassrumsverktyg, en övning eller en portalsida.

Tre principer styr alla val:

1. **Läsbart för alla elever**, även elever med dyslexi. Tydliga bokstäver, gott om luft, hög kontrast.
2. **Skolans färger, din stämpel.** Skolprofilens teal, gul och rosa bär sajten. Gradienten är din personliga signatur och används sparsamt.
3. **En färg, en betydelse.** Färgen på något ska alltid betyda samma sak.

---

## 2. Färger

### 2.1 Signaturgradienten (bannern)

```css
--gradient: linear-gradient(120deg, #66C7C2 0%, #FDD785 50%, #EC6095 100%);
```

Skolprofilens tre färger: teal, gul och rosa.

**Var gradienten får användas:**
- Bannern (header) på alla sidor i ljust tema.
- Toppdelen på en landningssida, som en förlängning av bannern (avsnitt 7b).
- Hela bakgrunden på en hemskärm (avsnitt 7c).
- En tunn linje (3px) under bannern i mörkt tema.
- Logotyp och enstaka dekorativa detaljer, till exempel ambient-bubblorna.

**Var den inte används:** staplar och diagram, knappar, kort, progressbars eller annat som återkommer i själva verktyget. Där används platta färger (avsnitt 2.3).

**Text i bannern är alltid mörk** (`#100e28`). Vit text når bara kontrasten 1,4–3,2:1 mot gradienten, medan mörk text når minst 6:1.

### 2.2 Grundfärger (PT Ljus)

```css
--bg:         #EFEFF3;  /* Sval ljusgrå sidbakgrund */
--surface:    #ffffff;  /* Kort, moduler */
--surface2:   #F4F4F7;  /* Sekundär yta, formelrutor, hover */
--border:     #CAC9D4;  /* Fält, knappar, avdelare */
--kant:       #9B99A9;  /* Kortens kant, tydligare än --border */

--text:       #100e28;  /* Primärtext (bläck) */
--muted:      #5d5966;  /* Sekundärtext, etiketter */

--accent:     #3D3A4B;  /* Knappar, länkar, aktiva val (bläck) */
--on-accent:  #ffffff;  /* Text på --accent */
```

Knapparna är bläck för att bannern ska bära skolans färger och för att teal bara ska betyda åk 7. Den gulvita bakgrunden (`#faf8f4`) och teal som knappfärg utgick 2026-12-22.

Den tidigare blå accenten (`#306BF0`) och lavendelbakgrunden (`#f6f4ff`) utgår. Blått finns kvar i paletten för information och länkar i längre texter.

### 2.3 Paletten: tre steg per färg

Varje färg finns i tre steg:

- **Ljus** för stora ytor och rutor (tips, definitioner) med mörk text på.
- **Bas** för chips, staplar, prickar och detaljer.
- **Djup** för text, linjer och tunna streck. Djup klarar 4.5:1 mot vit, sidbakgrunden och färgens egen ljusa yta.

| Färg | Ljus | Bas | Djup | Betydelse |
|---|---|---|---|---|
| Teal (skolan) | `#E5F5F5` | `#66C7C2` | `#2A726E` | Åk 7, tips |
| Gul (skolan) | `#FBF2E0` | `#FDD785` | `#9D5E00` | Åk 8, definitioner |
| Rosa (skolan) | `#FBE0EA` | `#EC6095` | `#C7185A` | Åk 9, det viktiga, utmaningar |
| Blå | `#E0ECFA` | `#5B9BE6` | `#1D68BF` | Information, länkar i text |
| Orange | `#FBECE0` | `#F4A261` | `#B64900` | Varningar, extra kategori |
| Grön | `#E6F4E7` | `#7CC47F` | `#377A3A` | **Endast** rätt svar och klart |
| Lila | `#EAE2F8` | `#A684E0` | `#7946D1` | Fördjupning, extra kategori |
| Röd | `#FBE3E0` | `#E8604F` | `#C42C1A` | **Endast** fel svar och fel |
| Grå | `#ECEBEF` | `#8A869A` | `#4A4757` | Neutralt, inaktivt, övrigt |
| Bläck | `#F4F3F7` | `#3D3A4B` | `#100E28` | Text, mörka ytor och knappar i AD (bas) |

**Regler för paletten**
- Gul har aldrig vit text. På gul bas används bläck (`#100e28`).
- Grönt betyder rätt och rött betyder fel, och används inte till något annat.
- Rosa och rött står aldrig bredvid varandra i samma diagram, eftersom de är lätta att blanda ihop.
- Ett diagram med en serie har en färg (teal bas). Rosa markerar det som sticker ut.
- Diagram med flera serier tar färgerna i ordningen teal, gul, rosa, blå, orange, lila, grå.

### 2.4 Årskursfärger

Färgerna följer bannern från vänster till höger:

| Årskurs | Bas | Text (djup) | Yta (ljus) |
|---|---|---|---|
| Åk 7 | `#66C7C2` teal | `#2A726E` | `#E5F5F5` |
| Åk 8 | `#FDD785` gul | `#9D5E00` | `#FBF2E0` |
| Åk 9 | `#EC6095` rosa | `#C7185A` | `#FBE0EA` |

Används konsekvent i årskurskort, badges, tidslinjepunkter och topstripes. Orange var tidigare åk 8 och är nu en fri extrafärg.

### 2.5 PT Mörk

Mörkt tema slås på med `data-theme="dark"` på `<html>` och sparas i `localStorage` under nyckeln **`pt-tema`** (inte `pt-theme`). Eftersom alla verktyg ligger på samma webbadress följer valet med mellan alla verktyg.

```css
--bg: #272727;  --surface: #303030;  --surface2: #3b3b3b;  --border: #4f4f4f;
--text: #E6E5E1;  --muted: #a7a6a2;
--accent: #E6E5E1;  --on-accent: #1b1b1b;
--hd-bg: #212121;  --hd-text: #D7D6D3;   /* + 3px gradientlinje under bannern */
```

I mörkt tema används **bas**-färgerna som textfärg, utom rosa och röd som får ljusare varianter: rosa `#F07FAA`, röd `#F27A7A`.

### 2.6 Profiler: AD och PT Purple

Samma grundstil, två ansikten. Profilen väljs med `data-profil` på `<html>`.

| | **AD** (`ad`, standard) | **PT Purple** (`pt-purple`) |
|---|---|---|
| Till | Elever och hela skolan | Verktyg till kollegor och egna sammanhang |
| Banner, ljust | Skolprofilens gradient, mörk text | Lila ton-i-ton `#8858D9 → #7946D1 → #6A3BC0`, vit text |
| Banner, mörkt | `#212121` + gradientlinje | `#17131F` + lila linje |
| Mönster i bannern | Inget (gradienten räcker) | Isometriska prickar som tonar in från höger: vita (22 %) i ljust, lila `#A684E0` (35 %) i mörkt. Stängs av med `data-monster="av"` |
| Bakgrund | `#EFEFF3` / mörkt `#272727` | `#F0ECF9` / mörkt `#1E1A26` |
| Knappar | Bläck `#3D3A4B` / mörkt `#E6E5E1` | Djup lila `#7946D1` / mörkt `#A684E0` |
| Logga i bannern (hemknapp) | PT-loggan, bara cirkeln med TP, i bannerns textfärg | PT-loggan i lila + "PT Verktyg" |
| Temaknapp | Skolans fågel: bläck i ljust, skolans färger i mörkt | Måne och sol |
| Sidfot | "© Patrick Tegnefur" + skolans logga | Namnet i bannern |

Båda profilerna har ljust och mörkt tema. Typsnitt, palett, figurstil och komponenter är desamma.

### 2.7 Ytstil

Väljs med `data-stil` på `<html>`:

- **`platt`** (standard): tydlig kant och mjuk skugga på korten, inga bubblor. Lugnast.
- **`kontur`**: bläckkanter och kort, skarp skugga, samma språk som figurerna.
- **`glas`**: färgbubblor i bakgrunden och glasade kort, men **bara** på kort med klassen `pt-kort--glas` (navigation, verktygsbank). Uppgifter och text är alltid solida. Projektorläget stänger av glaset.

---

## 3. Typografi

| Roll | Typsnitt | Vikt | Användning |
|---|---|---|---|
| Rubriker | **Montserrat** | 700 (H1 kan vara 800), 600 för små rubriker | H1–H3, logotyp, kortrubriker, momentrubriker |
| Brödtext och UI | **Lexend** | **300** normal, **500** fetstil | All övrig text, knappar, etiketter, siffror, svarsfält |

```css
--font-head: "Montserrat", system-ui, sans-serif;
--font-body: "Lexend", system-ui, sans-serif;

body   { font-family: var(--font-body); font-weight: 300; line-height: 1.6; }
b, strong, button, .badge { font-weight: 500; }
```

**Varför Lexend Light:** Lexend är gjord för läsflyt. Stort I har klackar, så att I, l och 1 skiljs åt. Den har ett enkelt a som i handskrift, och nollan har inget streck. Vikt 300 gör att den inte känns för fet. Sora, Inter, DM Sans, Atkinson, Patrick Hand och Playfair Display utgår.

**Läsbarhetsregler**
- Brödtext minst 16px, aldrig under 13px.
- Radlängd högst cirka 70 tecken.
- Radavstånd 1.6 för brödtext.
- Inga versaler i löpande text eller etiketter.
- Siffror i tabeller och resultat: `font-variant-numeric: tabular-nums`.

**Typsnittsfiler:** ladda helst ned typsnitten och lägg dem i `/brand/fonts/` i stället för att hämta från Google Fonts. Då skickas inga elevers IP-adresser till Google, och sidorna fungerar även om Google är blockerat på skolans nät. Båda typsnitten har licensen OFL och får delas fritt.

---

## 4. Matematik i text

**Alla divisioner skrivs som stående bråk, med tydlig täljare och tydlig nämnare.** Det gäller uppgifter, svar, lösningar, facit, bilder och utskrifter.

- Aldrig kolon (`12 : 4`), aldrig `÷` och aldrig snedstreck på en rad (`7/8`).
- Även bråk delat med bråk är ett stående bråk. Huvudstrecket är då längst och tjockast och står i höjd med likhetstecknet.
- Kolon används bara för skala (`1:50 000`) och förhållanden. Enheter skrivs som vanligt (`km/h`).
- Undantag: knappar på en miniräknare får ha `÷`, eftersom riktiga räknare har det.

```html
<span class="pt-brak"><span>3</span><span>4</span></span>

<!-- 3/4 delat med 2/5: lägg bråk i täljaren och nämnaren -->
<span class="pt-brak">
  <span><span class="pt-brak"><span>3</span><span>4</span></span></span>
  <span><span class="pt-brak"><span>2</span><span>5</span></span></span>
</span>
```

Stilen finns i `pt.css`, så du behöver inte skriva egen CSS.

- Komponenten använder samma typsnitt som texten, så att bråken ser likadana ut överallt.
- Svarsrutor (`<input>`) kan ligga direkt i täljare eller nämnare.
- Multiplikation skrivs med `·`, minus med `−` (riktigt minustecken), decimaltecken med komma.
- Tyngre formler (rotuttryck, ekvationssystem) kan senare få ett formelbibliotek. Bestäm det när behovet finns.

---

## 5. Figurer

Alla figurer (geometri, tallinjer, koordinatsystem, staplar) följer samma regler:

- **Linjer i bläck**, 2,5 px, rundade hörn. Hjälplinjer streckade, 1,5 px.
- **Snäll fyllning:** en färgs ljusa steg, högst två fyllnadsfärger per figur.
- **Markering i rosa djup** för det uppgiften handlar om, till exempel höjden i en triangel.
- **Etiketter i Lexend**, minst 15 px, gärna utanför figuren.
- **Rät vinkel** markeras alltid med en liten ruta.
- **Inga gradienter, emoji eller färger utan funktion.**

I SVG används klasserna `pt-figur`, `fig-linje`, `fig-yta`, `fig-hjalp`, `fig-mark`, `fig-vinkel`, `fig-mark-text` och `fig-namn`. Då följer figurerna automatiskt profil och tema.

---

## 5b. Skuggor, radier och avstånd

```css
--radius-sm: 8px;  --radius-md: 14px;  --radius-lg: 20px;  --radius-xl: 28px;  --radius-pill: 999px;

--shadow:    rgba(16, 14, 40, 0.08);
--shadow-sm: 0 2px 8px var(--shadow);
--shadow-md: 0 4px 20px var(--shadow);
--shadow-lg: 0 8px 40px var(--shadow);
```

Avstånd följer 8px-grid: `4 / 8 / 16 / 24 / 32 / 48 / 64 / 96px`.

---

## 6. Komponenter

### 6.1 Banner (header)
- Gradient som bakgrund i ljust tema, `#212121` med 3px gradientlinje i mörkt.
- Höjd minst 64px, `position: sticky`.
- Innehåll: PT-loggan som hemknapp, en tunn avdelare, sidans titel, och till höger knappar för projektorläge och tema.
- Verktygen är Patricks och skolan är sammanhanget. Därför står PT-loggan i bannern och skolans logga i sidfoten.
- Fågeln är temaknapp i profilen AD. Ett litet märke med måne eller sol visar vad den gör. `pt.js` ritar fågeln i `<button class="pt-ikonknapp" data-pt-tema>`, men bara inne i `pt-banner`.
- Text och ikoner är `#100e28` i ljust tema.

### 6.2 Kort
- `--surface`, 1.5px kant i `--kant`, radie `--radius-md`, skugga `--shadow-kort`.
- Topstripe på 4px i årskursens **bas**-färg. Aldrig gradient.
- Hover på klickbara kort: höj 3px och byt kantfärg till `--accent`.
- Glaskort (verktygsbanken): `rgba(255,255,255,0.62)` + `backdrop-filter: blur(18px)`.

### 6.3 Knappar
- **Primär:** `--accent` (bläck i AD, lila i PT Purple) med vit text, radie 8px, minst 44px hög.
- **Sekundär:** `--surface2` med text i `--accent-ink` och kant.
- **Diskret:** genomskinlig med kant.
- Högst en primärknapp per vy.

### 6.4 Pillar (filter och val)
- Rundade, minst 40px höga. Valt läge: `--accent` med vit text.
- Färgad prick (bas-färg) framför texten när pillen står för en kategori eller årskurs.
- Läget styrs med `aria-pressed="true|false"`.

### 6.5 Badges
- Ljus yta, kant i bas, text i djup. Exempel för åk 8: yta `#FBF2E0`, kant `#FDD785`, text `#9D5E00`.

### 6.6 Rutor
| Ruta | Färg | Rubrik |
|---|---|---|
| Tips | Teal ljus + teal bas-kant | "Tips" |
| Definition | Gul ljus + gul bas-kant | "Definition" |
| Utmaning | Rosa ljus + rosa bas-kant | "Utmaning" |

Rubriken i rutan skrivs i Montserrat 700, 13px, i rutans djupa färg.

### 6.7 Svarsfält och feedback
- Svarsfält: Lexend 500, 18px, centrerad, minst 44px hög.
- Rätt: grön kant och grön ljus yta, texten "✓ Rätt! Snyggt jobbat." i grön djup.
- Fel: röd kant och röd ljus yta, texten "↻ Inte riktigt, prova igen!" i röd djup.
- Feedback visas alltid med symbol och text, aldrig med enbart färg.

### 6.8 Diagram
- Platta bas-färger, inga gradienter.
- En serie: teal. Markering: rosa.
- Värden skrivs ut ovanför staplarna i `--text`.
- Gul stapel får ingen vit text.

### 6.9 Ambient-bubblor
Tre suddiga cirklar i teal, gul och rosa (`filter: blur(70px)`, opacitet 0.34 i ljust tema och 0.22 i mörkt) bakom innehållet.

### 6.10 Rörelse
- Temabytet växer ut från temaknappen. Bläck och stänk kommer lika ofta, skolans färger ungefär var tionde gång (bara i AD).
- Knappar och pillar fjädrar när man trycker (`--studs`). Rörelser är korta och får aldrig flytta innehållet runt omkring.
- Allt stängs av under `prefers-reduced-motion: reduce`. En sida kan stänga av temabytet med `data-temabyte="av"` på `<html>`.

---

## 7. Informationsarkitektur

```
Landningssida (index.html)
├── Årskurskort (Åk 7, Åk 8, Åk 9)  ← länk filtrerar via ?ak=N
└── Arbetsområde (t.ex. Geometri)
    └── Momentsida med flikar
        ├── Startuppgift / Förförståelsetest
        ├── Introduktion
        ├── Lärarledda genomgångar (video)
        ├── Interaktiva övningar (med scaffolding)
        └── Fördjupning / Repetition
```

| Slug | Titel | Åk |
|---|---|---|
| `taluppfattning` | Taluppfattning & tals användning | 7, 8 |
| `procent` | Procent | 8, 9 |
| `algebra` | Algebra | 7, 8, 9 |
| `geometri` | Geometri | 7, 8, 9 |
| `funk` | Samband & förändring | 8, 9 |
| `statistik` | Statistik & dataanalys | 7, 8, 9 |
| `sannolikhet` | Sannolikhet & kombinatorik | 7, 8, 9 |

Taggar: årskurs `ak7` `ak8` `ak9`, typ `interaktivt` `video` `övning` `test`.

URL-konventioner: `?ak=7|8|9` filtrerar på årskurs. Utan parameter visas alla.

---

## 7b. Landningssidor

Landningssidan är det första man möter i ett verktyg eller på en sajt med flera övningar. Förebilden är ADlas, `https://patricktegnefur.github.io/adlas/`. Ett verktyg med bara en funktion behöver ingen landningssida, utan öppnas direkt.

### Tanken
1. **Igång på ett tryck.** Eleven ska kunna börja öva utan att läsa, ställa in eller förstå hur sidan är uppbyggd.
2. **Visa i stället för att förklara.** Bilder och korta namn gör jobbet. En fråga som rubrik, högst en mening under en rubrik och ingen välkomsttext.
3. **Eleven först, läraren hittar ändå.** Lärarens väg in är en tydlig genväg, men aldrig det första man ser.
4. **Något som lever.** En rörlig detalj som hör till ämnet ger sidan karaktär. Resten är lugnt.

### Ordningen på sidan

| Del | Innehåll | Regel |
|---|---|---|
| Toppdel | En fråga ("Vad vill du öva på?"), filtret och en levande figur | Högst 256 px hög på dator och 340 px på mobil, med bannern inräknad |
| Öva direkt | Fem till sex färdiga korta pass, det sista är en överraskning | Startar med en gång. Göms när man har valt ett filter |
| Genvägar | "Fortsätt med …" och "Skapa en egen" | Fortsätt syns bara om det finns något att fortsätta med |
| Bildkort | Allt innehåll, ett kort per område | Övningarna ligger som pillar direkt på kortet, inte bakom ett extra klick |
| Sidfot | "© Patrick Tegnefur" och skolans logga | Som på alla sidor |
| Villkor | `LICENSE.md` i repot, samma text som i matteverktyg | Bara i repot, inte på sidorna |

### Toppdelen
- Bannern och toppdelen delar samma bakgrundsbild, så att de ser ut som en enda yta. Bilden är signaturgradienten med ett svagt veckmönster (`veck-ljus.svg`). I mörkt tema är den nästan svart (`veck-mork.svg`).
- Bannern ligger kvar när man rullar och har alltid en tät bakgrund. Innehåll får aldrig synas bakom knapparna.
- Figuren ritas i bläck och vitt och hör till ämnet: en jordglob i ADlas, en cirkel som rullar ut π på matematiksidan. Den rör sig en gång när sidan öppnas och stannar sedan. Ett tryck startar den igen.

### Filtret
- En vit, rundad rad med tre till fem val, där "Alla" står först. Markeringen är mörk och glider till det nya valet.
- När man rullar fäster filtret under bannern som en tät rad.
- Korten glider ut och in åt samma håll som markeringen. Är filtret fäst börjar det nya urvalet från rubriken.

### Bildkorten
- Bilden är två eller tre platta fält i teal, gul och rosa med sneda kanter, och en enkel figur i bläck och vitt ovanpå. Fälten delas olika så att korten inte blir likadana. Här är färgerna dekoration och betyder inte årskurs. På matematiksidan har korten i stället årskursens färg.
- En detalj i figuren rör sig när man pekar på eller trycker på kortet, till exempel kartnålen som hoppar.
- Kortet har radie `--radius-lg` och skugga men ingen kant, eftersom bilden redan ramar in det.
- Namnet är kort och står i Montserrat 700. Beskrivning bara när namnet inte räcker.

### Efter kortet
- Finns det flera sätt att öva väljer eleven sätt först, under en fråga som "Hur vill du öva?". Övningen fyller sedan hela fönstret, utan banner och sidfot, med ett kryss tillbaka till landningssidan.
- En länk som läraren har delat går direkt till övningen, förbi landningssidan.

### Rörelse, minne och teknik
- Korten tonar in ett i taget med 50 ms mellanrum. Under `prefers-reduced-motion: reduce` står allt stilla och figuren visas färdig.
- Det senaste passet sparas bara i webbläsaren (`localStorage`), aldrig på någon server.
- Muspekarens effekter ligger i `@media (hover: hover)`, annars hänger de kvar på pekskärm.
- Koden att utgå från finns i ADlas: `css/startvy.css`, `js/startvy.js` och `bild/`.

### Anpassa efter mottagaren

| | Elever (AD) | Lärare |
|---|---|---|
| Rubrik i toppdelen | En fråga | Ingen, verktygen ska nås direkt |
| Kort | Stora bildkort | Kompakta kort med ikon |
| Levande figur | Ja | Nej, temabytet räcker |
| Öva direkt | Ja | Nej |

---

## 7c. Hemskärmen

Samlingssidor där läraren väljer verktyg ser ut som hemskärmen på en telefon: Lärarverktyg, Matteverktyg och Översikt. Koden är gemensam, `brand/hemskarm.css` och `brand/hemskarm.js`, och hur den används står överst i js-filen.

- Bakgrunden är signaturgradienten med veckmönstret över hela sidan, och den står stilla när man rullar. I mörkt tema är den nästan svart.
- Varje verktyg är en appikon: en platta i gruppens basfärg med en figur i bläck och vitt, och namnet under. Färgen visar gruppen och betyder inte årskurs.
- Namnet får vara högst två rader. Är det för långt anges ett `kortnamn`.
- Är verktygen fler än ungefär 20 blir varje grupp en mapp.
- Sökfältet ligger överst. Enter öppnar den första träffen.
- Dockan längst ned har lärarens vanligaste verktyg, högst sju på dator och fyra på mobil. Den ändras med knappen Ändra och sparas bara i webbläsaren.

---

## 8. Verktygsbanken (PT Verktyg)

Fristående startsida för klassrumsverktyg som pinnas som app i Edge. Samma banner, palett och typsnitt som resten, med glaskort.

| Kategori | `data-category` | Färg |
|---|---|---|
| Klassrum | `klassrum` | Blå `#5B9BE6` |
| För läraren | `larare` | Orange `#F4A261` |
| För eleven | `elev` | Lila `#A684E0` |

Kategorierna får egna färger ur den utökade paletten, så att teal, gul och rosa bara betyder årskurs.

---

## 9. Filstruktur och gemensamma filer

Gemensamma filer ligger i roten av `patricktegnefur.github.io`, i mappen `brand/` (samma ställe som logotypen idag), och länkas med rot-relativa sökvägar:

```
/brand/
├── pt_logo.ico
├── pt.css          ← alla tokens och komponenter
├── pt.js           ← tema, projektorläge, sparade val
├── fonts/          ← Montserrat och Lexend (woff2)
└── logos/          ← pt-logo.svg, pt-ikon-*.png (appikoner), ad-logo-*.png, ad-fagel.png, pt-logo-bla.png, pt-logo-lila.png
```

Länka med full adress, `https://patricktegnefur.github.io/brand/pt.css`, så fungerar verktygen även när filen öppnas direkt från datorn.

Standardrader i varje sidas `<head>`:

```html
<link rel="icon" href="https://patricktegnefur.github.io/brand/pt_logo.ico">
<link rel="apple-touch-icon" href="https://patricktegnefur.github.io/brand/logos/pt-ikon-180.png">
<link rel="stylesheet" href="https://patricktegnefur.github.io/brand/pt.css">
<script src="https://patricktegnefur.github.io/brand/pt.js" defer></script>
```

Verktygets egen CSS använder variablerna (`var(--accent)`, `var(--ak8)` osv.) i stället för egna hex-koder. Då räcker det att ändra `pt.css` för att uppdatera alla verktyg samtidigt.

---

## 10. Responsivitet

- Mobile-first, testa på 375px bredd.
- Brytpunkter: `480px` / `768px` / `860px` (sidopanelen bryts) / `1100px`.
- Knappar och klickytor minst 44×44px.
- Stabila knapppositioner utan överraskande layoutskiften.

---

## 11. Tillgänglighet

- Kontrast minst 4.5:1 för all text och 3:1 för staplar, ikoner och kanter på kontroller.
- Färg är aldrig enda bäraren av information. Rätt och fel har alltid symbol och text.
- Alla interaktiva element går att nå med tangentbordet. Fokusring: `outline: 3px solid var(--accent); outline-offset: 2px`.
- `aria-label` på ikonknappar, `aria-pressed` på pillar och växlar.
- Animationer stängs av under `prefers-reduced-motion: reduce`.
- Projektorläge: `data-storlek="stor"` gör allt 25 % större.

---

## 12. Tonalitet och språk

- **Tilltal:** du (eleven). Varmt, uppmuntrande, aldrig nedlåtande.
- **Svåra ord förklaras** med ordlista eller tooltip.
- **Feedback:** alltid konstruktiv. "Inte riktigt, prova igen!", aldrig bara "Fel".
- **Gamification:** XP och streaks används men är aldrig huvudsyftet.

---

## 13. Pedagogiskt ramverk

### 13.1 Momentstruktur

| Fas | Innehåll | Grund |
|---|---|---|
| Aktivering | Startuppgift, förförståelsetest | Retrieval practice |
| Introduktion | Problembaserad ingång | Variationsteori: kontrast |
| Genomgång | Video + text | Dual coding |
| Guided practice | Interaktiv övning med scaffolding | Worked examples → fading |
| Independent practice | Varierande representationer | Interleaving |
| Konsolidering | Exit ticket, repetition | Spacing effect |

### 13.2 Scaffolding
- Börja med fullt stöd och dölj successivt.
- Variera en sak i taget.
- Ge omedelbar feedback.
- Låt eleven välja svårighetsgrad.

### 13.3 Variationsteori
- **Kontrast:** visa vad något inte är, bredvid vad det är.
- **Generalisering:** samma struktur, varierande tal och kontext.
- **Separation:** ändra en variabel i taget.
- **Fusion:** flera aspekter varierar samtidigt.

---

## 14. Checklista för ny sida eller nytt verktyg

- [ ] Länkar `pt.css`, `pt.js` och flikikonen från `https://patricktegnefur.github.io/brand/`
- [ ] `data-profil` och `data-stil` satta på `<html>`, `class="pt"` på `<body>`
- [ ] PT-loggan är hemknapp i bannern och skolans logga står i sidfoten (AD)
- [ ] Bannern har gradient och **mörk** text i ljust tema
- [ ] Gradienten används bara i bannern, inte i staplar, knappar eller kort
- [ ] Montserrat för rubriker, Lexend 300 för brödtext (500 för fetstil)
- [ ] Färger via variabler, inga egna hex-koder
- [ ] Åk 7 teal, åk 8 gul, åk 9 rosa
- [ ] Grönt bara för rätt, rött bara för fel, alltid med symbol och text
- [ ] Alla divisioner är stående bråk med `.pt-brak`, inget kolon, `÷` eller snedstreck
- [ ] Mörkt tema fungerar (`pt-tema`)
- [ ] Figurer följer figurreglerna (avsnitt 5)
- [ ] Landningssidan följer avsnitt 7b, om verktyget har en: igång på ett tryck, en fråga som rubrik, tät banner
- [ ] Mobile-first, testad på 375px, klickytor minst 44px
- [ ] Alla texter på svenska
