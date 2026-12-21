/* ==========================================================================
   PT Design 2.0 — pt.js
   Sköter de val som ska följa med eleven mellan ALLA verktyg:
   ljust/mörkt tema och projektorläge. Valen sparas i webbläsaren.

   Knappar som fungerar automatiskt, bara du lägger dem på sidan:
     <button class="pt-ikonknapp" data-pt-tema></button>      ljust / mörkt
     <button class="pt-ikonknapp" data-pt-storlek></button>   projektorläge

   Profil (ad / pt-purple) och stil (platt / rutat / kontur / glas)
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

  function uppdatera() {
    Object.keys(VAL).forEach(function (namn) {
      var v = VAL[namn], pa = html.dataset[v.attr] === v.pa;
      document.querySelectorAll('[data-pt-' + namn + ']').forEach(function (k) {
        k.setAttribute('aria-pressed', pa ? 'true' : 'false');
        k.setAttribute('aria-label', v.text(pa));
        k.title = v.text(pa);
        if (!k.hasAttribute('data-egen-ikon')) k.innerHTML = v.ikon(pa);
      });
    });
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    Object.keys(VAL).forEach(function (namn) {
      if (!e.target.closest('[data-pt-' + namn + ']')) return;
      var v = VAL[namn];
      var nytt = html.dataset[v.attr] === v.pa ? v.av : v.pa;
      html.dataset[v.attr] = nytt;
      spara(v.nyckel, nytt);
      uppdatera();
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
