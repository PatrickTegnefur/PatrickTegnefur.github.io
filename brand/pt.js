/* ==========================================================================
   PT Design 2.0 — pt.js
   Sköter de val som ska följa med eleven mellan ALLA verktyg:
   ljust/mörkt tema och projektorläge. Valen sparas i webbläsaren.

   Knappar som fungerar automatiskt, bara du lägger dem på sidan:
     <button class="pt-ikonknapp" data-pt-tema></button>      ljust / mörkt (blir skolans fågel i bannern i profilen AD)
     <button class="pt-ikonknapp" data-pt-storlek></button>   projektorläge

   Profil (ad / pt-purple) och stil (platt / kontur / glas)
   bestämmer du själv i <html>-taggen på varje sida.
   ========================================================================== */
(function () {
  var html = document.documentElement;

  /* STANDARD för verktyg som INTE själva anger profil eller stil i <html>.
     Ändra här för att byta utseende på alla sådana verktyg på en gång. */
  var STANDARD = { profil: 'ad', stil: 'platt' };
  if (!html.dataset.profil) html.dataset.profil = STANDARD.profil;
  if (!html.dataset.stil) html.dataset.stil = STANDARD.stil;

  var VAL = {
    tema:    { attr: 'theme',   nyckel: 'pt-tema',    av: 'light',  pa: 'dark',
               text: function (pa) { return pa ? 'Byt till ljust tema' : 'Byt till mörkt tema'; },
               ikon: function (pa) { return pa
                 ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
                 : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'; } },
    storlek: { attr: 'storlek', nyckel: 'pt-storlek', av: 'normal', pa: 'stor',
               text: function (pa) { return pa ? 'Normal textstorlek' : 'Projektorläge: större text'; },
               ikon: function () { return '<span aria-hidden="true">A<span style="font-size:1.35em">A</span></span>'; } }
  };

  function las(nyckel, standard) { try { return localStorage.getItem(nyckel) || standard; } catch (e) { return standard; } }
  function spara(nyckel, varde) { try { localStorage.setItem(nyckel, varde); } catch (e) { /* privat läge */ } }

  // Startläge, om raden i <head> saknas
  Object.keys(VAL).forEach(function (namn) {
    var v = VAL[namn];
    if (!html.dataset[v.attr]) html.dataset[v.attr] = las(v.nyckel, v.av);
  });

  /* Fågeln i bannerns temaknapp (profilen AD). Mått står även här, om en gammal pt.css ligger kvar i webbläsaren. */
  var FAGEL = '<svg class="pt-fagel" width="58" height="46" viewBox="-2 -2 256 199" aria-hidden="true">' +
    '<path class="pt-vinge" style="--f:#FFB92E;--o:.72" d="M54 0l73 37-36 71z"/><path style="--f:#0E9C97;--o:.6" d="M0 170l71-23-23 46z"/>' +
    '<path style="--f:#A3C71B;--o:.8" d="M141 77l77-26-52 102z"/><path style="--f:#FCE11B;--o:.95" d="M218 51l32 17-48 15z"/>' +
    '<path style="--f:#EC6095;--o:1" d="M127 37l39 116-118 40z"/></svg>' +
    '<svg class="pt-fagelmarke" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path class="bara-ljust" d="M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z"/>' +
    '<g class="bara-morkt"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></g></svg>';

  function uppdatera() {
    Object.keys(VAL).forEach(function (namn) {
      var v = VAL[namn], pa = html.dataset[v.attr] === v.pa;
      document.querySelectorAll('[data-pt-' + namn + ']').forEach(function (k) {
        k.setAttribute('aria-pressed', pa ? 'true' : 'false');
        k.setAttribute('aria-label', v.text(pa));
        k.title = v.text(pa);
        if (k.hasAttribute('data-egen-ikon')) return;
        var fagel = namn === 'tema' && html.dataset.profil === 'ad' && !!k.closest('.pt-banner');
        if (fagel && k.classList.contains('pt-fagelknapp')) return;      // redan ritad
        if (namn === 'tema') { k.classList.toggle('pt-fagelknapp', fagel); k.classList.toggle('pt-ikonknapp', !fagel); }
        k.innerHTML = fagel ? FAGEL : v.ikon(pa);
      });
    });
  }

  /* ---------- Animerat temabyte ----------
     Webbläsaren tar en bild av sidan före och efter bytet (View Transitions). Den nya bilden
     klipps ut med en form som växer från temaknappen. Bläck och stänk kommer lika ofta och
     skolans färger ungefär var tionde gång. PT Purple har bara bläck och stänk.
     Saknas stödet, eller vill användaren ha mindre rörelse, byts temat direkt.
     Stäng av på en sida med <html data-temabyte="av">. */
  const TID = { black: 1150, stank: 1150, farg: 1350 }, STEG = 30;
  const TAU = Math.PI * 2, slump = (a, b) => a + Math.random() * (b - a), klam = x => Math.max(0, Math.min(1, x));
  const mjuk = x => { x = klam(x); return x * x * (3 - 2 * x); };

  /* En sluten, mjuk form: radien får bero på vinkeln. Alla former ritas åt samma håll, så att de smälter ihop. */
  function flack(x, y, radie, n) {
    const p = [];
    for (let i = 0; i < n; i++) { const v = i / n * TAU, r = Math.max(0, radie(v)); p.push([x + Math.cos(v) * r, y + Math.sin(v) * r]); }
    const t = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1), mitt = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return 'M' + t(mitt(p[n - 1], p[0])) + p.map((q, i) => 'Q' + t(q) + ' ' + t(mitt(q, p[(i + 1) % n]))).join('') + 'Z';
  }
  /* Ojämn kant: några sinusvågor med slumpade lägen. Ger ett tal ungefär mellan −1 och 1. */
  function ojamn(vagor) {
    const v = vagor.map(k => [k, slump(0, TAU)]);
    return vinkel => v.reduce((s, [k, f]) => s + Math.sin(k * vinkel + f), 0) / v.length;
  }

  /* Varje effekt ger en funktion som ritar formen vid tiden t (0 till 1). R når skärmens bortersta hörn. */
  const FORMER = {
    black(x, y, R, W, H) {
      const kant = ojamn([5, 9, 14, 23]), fin = ojamn([17, 31, 44]);
      const front = t => R * 1.5 * (0.10 * mjuk(t / .22) + 0.90 * Math.pow(mjuk(t), 1.35));
      const smatt = Array.from({ length: 16 }, () => {           // små droppar som landar strax före kanten
        const v = slump(0, TAU), d = slump(.12, .95) * R, k = ojamn([2, 3, 5]);
        return { x: x + Math.cos(v) * d, y: y + Math.sin(v) * d, d, r: slump(6, 30), k };
      }).concat(Array.from({ length: 10 }, () => {               // och några som säkert syns på skärmen
        const px = slump(0, W), py = slump(0, H); return { x: px, y: py, d: Math.hypot(px - x, py - y), r: slump(6, 34), k: ojamn([2, 3, 5]) };
      }));
      return (t, baraFlack) => {
        const f = front(t), stor = flack(x, y, v => f * (1 + .34 * kant(v) + .07 * fin(v)), 200);
        return baraFlack ? stor : stor +
          smatt.map(s => { const g = mjuk((f - s.d * .62) / (R * .12)); return flack(s.x, s.y, v => s.r * g * (1 + .3 * s.k(v)), 14); }).join('');
      };
    },
    stank(x, y, R, W, H) {
      const kol = Math.max(2, Math.round(W / 300)), rad = Math.max(2, Math.round(H / 260)), cw = W / kol, ch = H / rad, full = Math.hypot(cw, ch) * 1.35;
      const droppar = [{ x, y, start: 0, k: ojamn([3, 5, 8]) }];
      for (let i = 0; i < kol; i++) for (let j = 0; j < rad; j++) {
        const px = (i + slump(.25, .75)) * cw, py = (j + slump(.25, .75)) * ch;
        droppar.push({ x: px, y: py, start: .08 + .42 * Math.hypot(px - x, py - y) / R + slump(-.05, .05), k: ojamn([3, 5, 8]) });
      }
      return t => droppar.map(d => {
        const u = klam((t - d.start) / (1 - d.start)), g = .16 * mjuk(u / .18) + .84 * Math.pow(mjuk(u), 1.6);   // landar snabbt, flyter sedan ut
        return flack(d.x, d.y, v => full * g * (1 + .22 * d.k(v)), 48);
      }).join('');
    }
  };
  FORMER.farg = FORMER.black;

  const bilder = (form, fram = t => t, fore = '', regel = '') => ({
    clipPath: Array.from({ length: STEG + 1 }, (_, i) => `path(${regel}"${fore}${form(fram(i / STEG))}")`)
  });

  let pagar = false, sallsynt = false;
  function valjEffekt() {
    sallsynt = !sallsynt && html.dataset.profil === 'ad' && Math.random() < .11;   // aldrig två gånger i rad
    return sallsynt ? 'farg' : Math.random() < .5 ? 'black' : 'stank';
  }

  function bytMedBlack(knapp, byt) {
    if (pagar) return;
    if (typeof Temabyte !== 'undefined') return byt();   // startsidan för lärarverktygen hade först en egen version
    if (!document.startViewTransition || html.dataset.temabyte === 'av' || matchMedia('(prefers-reduced-motion: reduce)').matches) return byt();
    pagar = true;
    const effekt = valjEffekt(), fargad = effekt === 'farg', duration = TID[effekt];
    const b = knapp.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, W = innerWidth, H = innerHeight;
    const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)), form = FORMER[effekt](x, y, R, W, H);
    const lager = document.createElement('div'); lager.className = 'pt-temabyte-farg';
    html.classList.add('pt-temabyte');
    const byte = document.startViewTransition(() => { byt(); if (fargad) document.body.append(lager); });
    byte.ready.then(() => {
      // Skolans färger flyter ut först, och det nya temat följer efter i samma form
      html.animate(bilder(form, fargad ? t => klam(t / .72) : undefined), { duration, fill: 'both', pseudoElement: '::view-transition-new(root)' });
      if (fargad) lager.animate(bilder(t => form(t, true), t => klam((t - .28) / .72), `M-9 -9H${W + 9}V${H + 9}H-9Z`, 'evenodd,'), { duration, fill: 'both' });
    }).catch(() => {});
    byte.finished.finally(() => { lager.remove(); html.classList.remove('pt-temabyte'); pagar = false; });
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    Object.keys(VAL).forEach(function (namn) {
      var knapp = e.target.closest('[data-pt-' + namn + ']');
      if (!knapp) return;
      var v = VAL[namn];
      function byt() {
        var nytt = html.dataset[v.attr] === v.pa ? v.av : v.pa;
        html.dataset[v.attr] = nytt;
        spara(v.nyckel, nytt);
        uppdatera();
      }
      if (namn !== 'tema') return byt();
      if (knapp.classList.contains('pt-fagelknapp')) { knapp.classList.add('pt-flyger'); setTimeout(function () { knapp.classList.remove('pt-flyger'); }, 950); }
      bytMedBlack(knapp, byt);
    });
  });

  // Byter man tema i en flik följer andra öppna flikar med
  window.addEventListener('storage', function (e) {
    Object.keys(VAL).forEach(function (namn) {
      var v = VAL[namn];
      if (e.key === v.nyckel && e.newValue) { html.dataset[v.attr] = e.newValue; uppdatera(); }
    });
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', uppdatera);
  else uppdatera();

  /* ---------- Hjälpfunktioner för övningar ----------
     PT.rattning(svarsfält, feedbackruta, ärRätt)
     PT.tal("3,5")  -> 3.5   (tar emot både komma och punkt)              */
  window.PT = window.PT || {};
  window.PT.rattning = function (falt, ruta, ratt, text) {
    if (falt) { falt.classList.toggle('ar-ratt', ratt); falt.classList.toggle('ar-fel', !ratt); }
    if (ruta) {
      ruta.classList.toggle('ar-ratt', ratt); ruta.classList.toggle('ar-fel', !ratt);
      ruta.textContent = text || (ratt ? 'Rätt! Snyggt jobbat.' : 'Inte riktigt – prova igen!');
    }
  };
  window.PT.nollstall = function (falt, ruta) {
    if (falt) { falt.classList.remove('ar-ratt', 'ar-fel'); falt.value = ''; }
    if (ruta) { ruta.classList.remove('ar-ratt', 'ar-fel'); ruta.textContent = ''; }
  };
  window.PT.tal = function (s) { return parseFloat(String(s).trim().replace(/\s/g, '').replace(',', '.')); };
})();
