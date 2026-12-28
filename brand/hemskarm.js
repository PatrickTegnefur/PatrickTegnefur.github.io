/* ==========================================================================
   PT Design 2.0: Hemskärmen (se hemskarm.css)

   Hemskarm({
     mal:     elementet som hemskärmen ritas i
     grupper: [{ id, namn, farg, verktyg: [{ namn, kortnamn?, kort, ikon, lank }] }]
              farg är en av palettens färger: teal, gul, rosa, bla, orange, lila, gra
     ikoner:  { namn: 'innehållet i en svg på 48 × 48' }. Klassen y fylls med vitt, klassen r rör sig så som --till säger
     docka:   namnen på de verktyg som ligger i dockan från början
     nyckel:  namnet som dockan sparas under i webbläsaren
     mappar:  true om varje grupp ska vara en mapp (bra när verktygen är många)
     appar:   samlingar som visas överst när mappar är true, samma form som verktyg men med egen farg
     fot:     html som visas under ikonerna
     minne:   var dockan sparas, annars localStorage
   })
   ========================================================================== */
function Hemskarm({ mal, grupper, ikoner, docka: start, nyckel, mappar = false, appar = [], fot = '', minne }) {
  const alla = grupper.flatMap(g => g.verktyg.map(v => ({ ...v, farg: g.farg, grupp: g.namn })));
  const hitta = namn => alla.find(v => v.namn === namn);
  const liten = matchMedia('(max-width: 760px)');   // samma gräns som i hemskarm.css

  let docka = start, andrar = false;
  try { minne = minne || localStorage; docka = JSON.parse(minne.getItem(nyckel)) || start; } catch (e) { /* privat läge */ }
  docka = docka.filter(hitta);                      // verktyg som har tagits bort försvinner ur dockan
  const spara = () => { try { minne.setItem(nyckel, JSON.stringify(docka)); } catch (e) { /* privat läge */ } };

  const ikon = namn => `<svg class="hs-ikon" viewBox="0 0 48 48" aria-hidden="true">${ikoner[namn]}</svg>`;
  const app = (v, i) => `<a class="hs-app ${i === undefined ? '' : 'hs-in'}" href="${v.lank}" data-namn="${v.namn}" title="${v.kort}" style="--i: ${i || 0}"><span class="hs-platta" style="--f: var(--${v.farg})">${ikon(v.ikon)}</span><span class="hs-namn">${v.kortnamn || v.namn}</span></a>`;
  const mapp = (g, i) => `<button class="hs-app hs-in" type="button" data-mapp="${g.id}" style="--i: ${i}"><span class="hs-platta hs-mapp" style="--f: var(--${g.farg})">${g.verktyg.slice(0, 4).map(v => `<i>${ikon(v.ikon)}</i>`).join('')}</span><span class="hs-namn">${g.namn}</span></button>`;
  const del = (namn, rutor, klass = '') => `<section class="${klass}"><h2>${namn}</h2><div class="hs-rutor">${rutor.join('')}</div></section>`;

  mal.innerHTML = `<label class="hs-sok"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><span class="pt-dold">Sök verktyg</span><input type="search" placeholder="Sök verktyg" autocomplete="off"></label>
    <div class="hs-skarm"></div>${fot ? `<div class="hs-fot">${fot}</div>` : ''}
    <nav class="hs-docka" aria-label="Dina verktyg"></nav><dialog class="hs-lada" aria-labelledby="hs-lada-namn"></dialog>`;
  const [sok, skarm, rad, lada] = ['.hs-sok input', '.hs-skarm', '.hs-docka', '.hs-lada'].map(v => mal.querySelector(v));

  function rita() {
    const ord = sok.value.toLowerCase().split(/\s+/).filter(Boolean);
    let i = 0;
    if (ord.length) {
      const traffar = alla.filter(v => ord.every(o => [v.namn, v.kort, v.grupp].join(' ').toLowerCase().includes(o)));
      skarm.innerHTML = traffar.length ? `<div class="hs-rutor">${traffar.map(v => app(v)).join('')}</div>` : '<p role="status">Inget verktyg hittades. Prova ett annat ord.</p>';
    } else if (mappar) {
      skarm.innerHTML = (appar.length ? del('Samlingar', appar.map(a => app(a, i++))) : '') + del('Alla verktyg', grupper.map(g => mapp(g, i++)), 'hs-mappar');
    } else skarm.innerHTML = grupper.map(g => del(g.namn, g.verktyg.map(v => app({ ...v, farg: g.farg }, i++)))).join('');
    marken();
  }
  function ritaDocka() {
    rad.innerHTML = (docka.length ? docka.map(n => app(hitta(n))).join('') : '<p>Dockan är tom</p>') + `<button class="hs-andra" type="button" aria-label="${andrar ? 'Klar med dockan' : 'Ändra dockan'}">${andrar ? 'Klar' : 'Ändra'}</button>`;
    marken();
  }
  /* I Ändra-läget får ikonerna ett plus eller minus, och ett tryck flyttar dem till eller från dockan */
  function marken() {
    mal.classList.toggle('hs-andrar', andrar);
    mal.querySelectorAll('.hs-marke').forEach(m => m.remove());
    if (andrar) mal.querySelectorAll('a.hs-app').forEach(a => {
      const med = docka.includes(a.dataset.namn);
      if (!hitta(a.dataset.namn) || (med && !rad.contains(a))) return;
      a.insertAdjacentHTML('afterbegin', `<span class="hs-marke"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14${med ? '' : 'M12 5v14'}"/></svg><span class="pt-dold">${med ? 'Ta bort från dockan: ' : 'Lägg i dockan: '}</span></span>`);
    });
  }
  function oppna(knapp) {
    const g = grupper.find(x => x.id === knapp.dataset.mapp), b = knapp.getBoundingClientRect();
    lada.innerHTML = `<header><h2 id="hs-lada-namn">${g.namn}</h2><button class="hs-stang" type="button" aria-label="Stäng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><div class="hs-rutor">${g.verktyg.map(v => app({ ...v, farg: g.farg })).join('')}</div>`;
    // Mappen växer fram från sin plats på skärmen
    lada.style.setProperty('--dx', b.x + b.width / 2 - innerWidth / 2 + 'px');
    lada.style.setProperty('--dy', b.y + b.height / 2 - innerHeight / 2 + 'px');
    marken(); lada.showModal();
  }

  mal.addEventListener('click', e => {
    if (e.target.closest('.hs-andra')) { andrar = !andrar; ritaDocka(); rad.querySelector('.hs-andra').focus(); return; }
    const m = e.target.closest('[data-mapp]');
    if (m) return oppna(m);
    if (e.target === lada || e.target.closest('.hs-stang')) return lada.close();
    const a = e.target.closest('a.hs-app');
    if (!andrar || !a || !hitta(a.dataset.namn)) return;
    e.preventDefault();
    const namn = a.dataset.namn, plats = liten.matches ? 4 : 7;
    docka = docka.includes(namn) ? docka.filter(n => n !== namn) : [...docka, namn].slice(-plats);   // är dockan full lämnar den första plats
    spara(); ritaDocka();
  });
  sok.addEventListener('input', rita);
  sok.addEventListener('keydown', e => {
    if (e.key === 'Escape') { sok.value = ''; rita(); }
    if (e.key === 'Enter' && sok.value.trim()) { const a = skarm.querySelector('a'); if (a) a.click(); }   // öppnar första träffen
  });

  const banner = document.querySelector('.pt-banner'), skugga = () => banner.classList.toggle('skrollad', scrollY > 2);
  addEventListener('scroll', skugga, { passive: true });
  rita(); ritaDocka(); skugga();
}
