/* Ritar översikten av listan i lista.js: hemskärmen, och listan med sökning, filter och Kopiera länk. */
(() => {
  const $ = id => document.getElementById(id);
  const samlingar = new Map(SAMLINGAR.map(s => [s.repo, s.namn]));
  const adress = v => BAS + v.repo + '/' + (v.mapp || '');
  const fristaende = v => !samlingar.has(v.repo) && !FLERA_SIDOR.includes(v.repo);
  const sokbar = (v, grupp) => [v.namn, v.kort, v.repo, samlingar.get(v.repo), v.ersatt, grupp].join(' ').toLowerCase();

  const kopiera = v => `<button class="kopiera" type="button" data-lank="${adress(v)}" aria-label="Kopiera länken till ${v.namn}" title="Kopiera länken">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V4h11v1"/></svg></button>`;

  const rad = (v, grupp) => `<li class="rad" data-sok="${sokbar(v, grupp)}" data-fri="${fristaende(v)}">
      <div><h3><a href="${adress(v)}">${v.namn}</a></h3>
      <p>${v.ersatt ? 'Ersatt av ' + v.ersatt : v.kort}</p></div>
      <a class="repo" href="${GITHUB + v.repo}" title="Öppna repot ${v.repo} på GitHub" aria-label="Repot ${v.repo} på GitHub">${samlingar.get(v.repo) || (fristaende(v) && !v.ersatt ? 'Fristående' : v.repo)}</a>
      ${kopiera(v)}
    </li>`;

  $('samlingar').innerHTML = SAMLINGAR.map(s => `<a class="pt-kort samling" href="${adress(s)}" style="--yta: var(--${s.farg}-yta)">
      <svg class="ikon" viewBox="0 0 48 48" aria-hidden="true">${IKONER[s.ikon]}</svg>
      <span><b>${s.namn}</b><span>${s.kort}</span></span></a>`).join('');

  $('grupper').innerHTML = GRUPPER.map(g => `<section class="pt-kort grupp">
      <h2>${g.namn}</h2><ul>${g.verktyg.map(v => rad(v, g.namn)).join('')}</ul></section>`).join('');
  $('aldre-lista').innerHTML = ALDRE.map(v => rad(v, 'äldre versioner')).join('');
  $('aldre-antal').textContent = ALDRE.length;

  /* ---------- Sökning och filter ---------- */
  const sok = $('sok'), pillar = [...document.querySelectorAll('[data-filter]')];
  let baraFria = false;

  const filtrera = () => {
    const ord = sok.value.toLowerCase().split(/\s+/).filter(Boolean), aktivt = ord.length > 0 || baraFria;
    let antal = 0;
    document.querySelectorAll('.rad').forEach(r => {
      r.hidden = !(ord.every(o => r.dataset.sok.includes(o)) && (!baraFria || r.dataset.fri === 'true'));
      if (!r.hidden) antal++;
    });
    document.querySelectorAll('.grupp').forEach(g => { g.hidden = !g.querySelector('.rad:not([hidden])'); });
    $('samlingar').hidden = aktivt;
    if (ord.length) $('aldre').open = !$('aldre').hidden;   // träffar bland de äldre ska synas direkt
    $('traffar').textContent = aktivt ? (antal ? antal + (antal === 1 ? ' träff' : ' träffar') : 'Inget verktyg hittades.') : '';
  };

  sok.addEventListener('input', () => { if (!sok.value) $('aldre').open = false; filtrera(); });
  sok.addEventListener('keydown', e => { if (e.key === 'Escape') { sok.value = ''; $('aldre').open = false; filtrera(); } });
  pillar.forEach(p => p.addEventListener('click', () => {
    baraFria = p.dataset.filter === 'fria';
    pillar.forEach(q => q.setAttribute('aria-pressed', q === p));
    filtrera();
  }));

  /* ---------- Kopiera länk ---------- */
  let klocka;
  document.addEventListener('click', async e => {
    const k = e.target.closest('.kopiera');
    if (!k) return;
    let text = 'Länken är kopierad';
    try { await navigator.clipboard.writeText(k.dataset.lank); }
    catch { text = 'Det gick inte att kopiera. Länken är ' + k.dataset.lank; }
    $('besked').textContent = text;
    $('besked').classList.add('syns');
    clearTimeout(klocka); klocka = setTimeout(() => $('besked').classList.remove('syns'), 2500);
  });

  /* ---------- Hemskärmen ---------- */
  Hemskarm({
    mal: $('hemskarm'), ikoner: IKONER, mappar: true, nyckel: 'oversikt-docka',
    docka: ['Placering', 'Klasstimer', 'Startuppgifter och exit-tickets', 'Miniräknare'],
    appar: SAMLINGAR.map(s => ({ ...s, lank: adress(s) })),
    grupper: GRUPPER.map(g => ({ ...g, namn: g.mapp || g.namn, verktyg: g.verktyg.map(v => ({ ...v, lank: adress(v) })) })),
    fot: '<a class="pt-knapp pt-knapp--sekundar" href="#lista">Lista med repon och äldre versioner</a>'
  });
  const visa = () => {
    const lista = location.hash === '#lista';
    document.documentElement.classList.toggle('pt-hemskarm', !lista);
    $('hemskarm').hidden = lista; $('listvy').hidden = !lista; scrollTo(0, 0);
  };
  addEventListener('hashchange', visa); visa();
})();
