(function () {
  'use strict';
  const { T, TOPICS, Q, LEARN, name } = window.SCI;
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const byId = {}; Q.forEach(q => { byId[q.id] = q; });

  /* ---------- storage (stays on this device) ---------- */
  const KEY = 'sci41-koerper';
  let store = { settings: { ro: false, bank: true, art: false }, stats: {} };
  try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); store.settings = Object.assign(store.settings, o.settings || {}); store.stats = o.stats || {}; } } catch (e) { /* private mode */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } }
  const S = store.settings;

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function norm(s) {
    return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[„“”"'’.,!?;:()\-–]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const tol = w => (w.length <= 5 ? 1 : 2);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const ARTS = ['der', 'die', 'das'];

  /* ---------- answer checking ---------- */
  // every word the app knows, to tell "another word" from "a typo"
  const ALL = [];
  Object.keys(T).forEach(k => T[k].f.forEach(([a, w]) => ALL.push({ k, a, w, n: norm(w) })));

  function checkWord(input, k) {
    const want = T[k];
    const main = name(k);
    let txt = norm(input);
    if (!txt) return { st: 'no', msg: `Richtig: <b>${main}</b>` };
    let art = null;
    const parts = txt.split(' ');
    if (ARTS.includes(parts[0]) && parts.length > 1) { art = parts.shift(); txt = parts.join(' '); }
    txt = txt.replace(/ /g, '');
    const matches = want.f.filter(([, w]) => norm(w).replace(/ /g, '') === txt);
    const exact = (art && matches.find(f => f[0] === art)) || matches[0];
    if (exact && exact[2] === 'half') {
      return { st: 'almost', msg: `Fast! Schreib das ganze Wort: <b>${main}</b>` };
    }
    if (exact) {
      const full = exact[0] + ' ' + exact[1];
      if (art && art !== exact[0]) return { st: 'almost', msg: `Das Wort stimmt, aber der Artikel ist <b>${exact[0]}</b>: <b>${full}</b>` };
      if (!art && S.art) return { st: 'almost', msg: `Das Wort stimmt. Mit Artikel: <b>${full}</b>` };
      const more = exact[2] ? ` Genauer: <b>${main}</b>` : '';
      if (!art) return { st: 'ok', msg: `Mit Artikel: <b>${full}</b>.` + more };
      return { st: 'ok', msg: more };
    }
    const other = ALL.find(o => o.k !== k && o.n.replace(/ /g, '') === txt);
    if (other) return { st: 'no', msg: `„${esc(input.trim())}“ ist ein anderes Wort. Richtig: <b>${main}</b>` };
    let best = 99, bestF = null;
    want.f.forEach(f => { const d = lev(txt, norm(f[1]).replace(/ /g, '')); if (d < best) { best = d; bestF = f; } });
    const nearOther = ALL.some(o => o.k !== k && lev(txt, o.n.replace(/ /g, '')) < best);
    if (bestF && best <= tol(bestF[1]) && !nearOther) {
      return { st: 'almost', msg: `Fast! Achte auf die Schreibweise: <b>${bestF[0]} ${bestF[1]}</b>` };
    }
    return { st: 'no', msg: `Richtig: <b>${main}</b>` };
  }

  function checkGap(input, accepts) {
    const t = norm(input).replace(/ /g, '');
    if (!t) return 'no';
    if (accepts.some(a => norm(a).replace(/ /g, '') === t)) return 'ok';
    if (accepts.some(a => lev(t, norm(a).replace(/ /g, '')) <= tol(a))) return 'almost';
    return 'no';
  }
  const PTS = { ok: 1, almost: 0.5, no: 0 };

  function points(q) {
    switch (q.type) {
      case 'label': return q.keys.length;
      case 'assign': return q.rows.length;
      case 'gap': return q.gaps.length;
      case 'open': return q.ideas.length;
      default: return 1;
    }
  }

  /* ---------- speech ---------- */
  function speak(html) {
    if (!('speechSynthesis' in window)) return;
    const d = document.createElement('div'); d.innerHTML = html;
    const u = new SpeechSynthesisUtterance(d.textContent.replace(/___/g, '…'));
    u.lang = 'de-DE'; u.rate = 0.9;
    const v = speechSynthesis.getVoices().find(x => /^de/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  /* ---------- umlaut keys ---------- */
  let lastField = null;
  document.addEventListener('focusin', e => { if (e.target.matches('input[type=text], textarea')) lastField = e.target; });
  function umlautBar() {
    return `<div class="uml">${['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" class="ukey" data-c="${c}">${c}</button>`).join('')}</div>`;
  }
  document.addEventListener('pointerdown', e => { if (e.target.closest('.ukey, .chip')) e.preventDefault(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('.ukey');
    if (!b || !lastField || lastField.disabled) return;
    const f = lastField, s = f.selectionStart ?? f.value.length, en = f.selectionEnd ?? s;
    f.value = f.value.slice(0, s) + b.dataset.c + f.value.slice(en);
    f.focus(); f.setSelectionRange(s + 1, s + 1);
  });

  /* ---------- home ---------- */
  function topicMastery(tid) {
    const qs = Q.filter(q => q.topic === tid);
    const done = qs.filter(q => store.stats[q.id] && store.stats[q.id].last === 1).length;
    return Math.round(100 * done / qs.length);
  }
  function mistakes() { return Q.filter(q => store.stats[q.id] && store.stats[q.id].last < 1); }

  function daysLeft() {
    const now = new Date(); const t = new Date(2026, 11, 8);
    const d = Math.ceil((t - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    return d;
  }

  function home() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const d = daysLeft();
    const when = d > 1 ? `Der Test ist in <b>${d} Tagen</b> (Dienstag, 8.12.).` : d === 1 ? 'Der Test ist <b>morgen</b>! Du schaffst das.' : d === 0 ? 'Heute ist der Test. Viel Glück!' : '';
    const nm = mistakes().length;
    app.innerHTML = `
      <header class="top"><h1>🧠 Unser Körper</h1><p class="sub">Sciences · Zyklus 4.1 · Wiederholung für den Test</p>
      ${when ? `<p class="when">${when}</p>` : ''}</header>
      <div class="bigbtns">
        <button class="big test" id="b-test">📝 Probetest<span>wie im echten Test, alle Themen</span></button>
        <button class="big mix" id="b-mix">🎲 Gemischt üben<span>15 Fragen aus allen Themen</span></button>
        <button class="big err" id="b-err" ${nm ? '' : 'disabled'}>🔁 Meine Fehler<span>${nm ? nm + ' Fragen noch einmal' : 'noch keine Fehler'}</span></button>
      </div>
      <h2>Themen</h2>
      <div class="topics">${TOPICS.map(t => `
        <div class="tcard">
          <div class="thead"><span class="ticon">${t.icon}</span><div><b>${t.t}</b><small>${t.page}</small>${S.ro ? `<small class="ro">${t.ro}</small>` : ''}</div></div>
          <div class="bar"><i style="width:${topicMastery(t.id)}%"></i></div>
          <div class="tbtns"><button data-learn="${t.id}" class="ghost">📖 Lernen</button><button data-prac="${t.id}">✏️ Üben</button></div>
        </div>`).join('')}</div>
      ${settingsHtml()}
      <p class="foot">Alles bleibt auf diesem Gerät. Keine Anmeldung, keine Werbung.</p>`;
    $('#b-test').onclick = () => startTest();
    $('#b-mix').onclick = () => startSession('mix', shuffle(Q.filter(q => !q.big)).slice(0, 15));
    $('#b-err').onclick = () => startSession('err', shuffle(mistakes()).slice(0, 15));
    app.querySelectorAll('[data-learn]').forEach(b => b.onclick = () => learn(b.dataset.learn));
    app.querySelectorAll('[data-prac]').forEach(b => b.onclick = () => startTopic(b.dataset.prac));
    bindSettings(home);
    window.scrollTo(0, 0);
  }

  function settingsHtml() {
    return `<details class="settings"><summary>⚙️ Einstellungen</summary>
      <label><input type="checkbox" id="s-ro" ${S.ro ? 'checked' : ''}> Hilfe auf Rumänisch zeigen <small>(Ajutor în română)</small></label>
      <label><input type="checkbox" id="s-bank" ${S.bank ? 'checked' : ''}> Wörterkasten beim Beschriften (beim Üben)</label>
      <label><input type="checkbox" id="s-art" ${S.art ? 'checked' : ''}> Artikel verlangen (ohne der/die/das nur halber Punkt)</label>
      <button class="ghost small" id="s-reset">Fortschritt löschen</button></details>`;
  }
  function bindSettings(refresh) {
    const ro = $('#s-ro'); if (!ro) return;
    ro.onchange = () => { S.ro = ro.checked; save(); refresh(); };
    $('#s-bank').onchange = e => { S.bank = e.target.checked; save(); };
    $('#s-art').onchange = e => { S.art = e.target.checked; save(); };
    $('#s-reset').onclick = () => { if (confirm('Den ganzen Fortschritt löschen?')) { store.stats = {}; save(); refresh(); } };
  }

  /* ---------- learn ---------- */
  function learn(tid) {
    const t = TOPICS.find(x => x.id === tid), L = LEARN[tid];
    let fig = '';
    if (L.fig) {
      const f = window.FIGS.list[L.fig];
      const keys = L.figKeys || f.marks.map(m => m.key);
      fig = `<div class="figbox">${window.FIGS.render(L.fig, { keys })}
        ${keys.length ? `<ol class="legend">${keys.map(k => `<li><b>${name(k)}</b>${S.ro ? ` <span class="ro">${T[k].ro}</span>` : ''}</li>`).join('')}</ol>` : ''}</div>`;
    }
    const table = L.table ? `<table class="tbl">${L.table.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</table>` : '';
    app.innerHTML = `<div class="bar-top"><button class="ghost" id="back">← Zurück</button><span>${t.icon} ${t.t}</span></div>
      <p class="page">${t.page}</p>
      <div class="learn">${fig}<div class="facts">${L.items.map(([de, ro]) => `<p>${de}${S.ro ? `<span class="ro">${ro}</span>` : ''}</p>`).join('')}${table}
      ${L.fig === 'skelett' || L.fig === 'organe' || L.fig === 'wirbel' ? '<p class="tip">Tipp: Decke die Namen mit der Hand ab und sag sie laut.</p>' : ''}</div></div>
      <div class="center"><button id="go">✏️ Jetzt üben</button></div>`;
    $('#back').onclick = home;
    $('#go').onclick = () => startTopic(tid);
    window.scrollTo(0, 0);
  }

  /* ---------- sessions ---------- */
  let sess = null;
  function startTopic(tid) {
    const qs = Q.filter(q => q.topic === tid && !q.big);
    const st = q => store.stats[q.id];
    const wrong = shuffle(qs.filter(q => st(q) && st(q).last < 1));
    const fresh = shuffle(qs.filter(q => !st(q)));
    const good = shuffle(qs.filter(q => st(q) && st(q).last === 1));
    let list = wrong.concat(fresh, good).slice(0, 12);
    // make sure the "Beschrifte" picture comes up when the topic has one
    const lab = qs.filter(q => q.type === 'label');
    if (lab.length && !list.some(q => q.type === 'label')) list[list.length - 1] = lab[Math.floor(Math.random() * lab.length)];
    if (tid === 'ske' && Math.random() < 0.5) list[list.length - 1] = byId['ske-label-all'];
    startSession('topic', shuffle(list), tid);
  }

  function startTest() {
    const pick = ids => byId[ids[Math.floor(Math.random() * ids.length)]];
    const list = [
      byId['reg-label4'], pick(['reg-assign-1', 'reg-assign-2']), byId['ske-label-all'], byId['auf-tick'],
      byId['org-label'], pick(['fun-assign', 'fun-assign-2']), pick(['fun-open-herz', 'fun-open-haut']), pick(['fun-gap-haut', 'fun-gap-gehirn', 'fun-gap-lunge']),
      byId['gel-open-arten'], byId['gel-assign'], pick(['gel-open-kugel', 'gel-open-scharnier']), byId['wir-label'], byId['mil-open'],
    ];
    startSession('test', list);
  }

  function startSession(mode, list, tid) {
    sess = { mode, tid, list: list.slice(), idx: 0, res: [], again: new Set() };
    showQ();
  }

  /* ---------- question screen ---------- */
  function showQ() {
    const q = sess.list[sess.idx];
    const n = sess.list.length;
    const test = sess.mode === 'test';
    const bank = !test && S.bank;
    let body = '';
    let fig = '';
    if (q.fig) {
      if (q.type === 'mc') fig = window.FIGS.render(q.fig);
      else fig = window.FIGS.render(q.fig, { keys: q.keys });
    }
    switch (q.type) {
      case 'mc': {
        const order = q.noShuffle ? q.opts.map((_, i) => i) : shuffle(q.opts.map((_, i) => i));
        body = `<div class="opts">${order.map(i => `<button class="opt" data-i="${i}">${q.opts[i]}</button>`).join('')}</div>`;
        break;
      }
      case 'tf':
        body = `<div class="opts two"><button class="opt" data-v="1">✔ richtig</button><button class="opt" data-v="0">✘ falsch</button></div>`;
        break;
      case 'tick': {
        const order = shuffle(q.opts.map((_, i) => i));
        body = `<div class="ticks">${order.map(i => `<button class="tick" data-i="${i}"><span class="box"></span>${q.opts[i]}</button>`).join('')}</div>
          <div class="center"><button id="chk">Prüfen</button></div>`;
        break;
      }
      case 'word':
        body = `<div class="wordrow"><input type="text" id="w" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="der / die / das …"></div>${umlautBar()}
          <div class="center"><button id="chk">Prüfen</button></div>`;
        break;
      case 'gap': {
        let i = 0;
        const txt = q.q.replace(/___/g, () => `<input type="text" class="gapin" data-g="${i++}" autocomplete="off" autocapitalize="off" spellcheck="false">`);
        body = `<p class="gaptext">${txt}</p>${umlautBar()}<div class="center"><button id="chk">Prüfen</button></div>`;
        break;
      }
      case 'label': {
        const words = q.keys.map(name);
        body = `<div class="labels">${q.keys.map((k, i) => `<div class="lrow"><span class="lnum">${i + 1}</span><input type="text" class="lab" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="sol"></span></div>`).join('')}</div>
          ${bank ? `<div class="bank"><small>Wörterkasten – tippe auf ein Wort:</small>${shuffle(words).map(w => `<button type="button" class="chip">${w}</button>`).join('')}</div>` : ''}
          ${umlautBar()}<div class="center"><button id="chk">Prüfen</button></div>`;
        break;
      }
      case 'find':
        body = `<div class="opts nums">${q.keys.map((k, i) => `<button class="opt num" data-k="${k}">${i + 1}</button>`).join('')}</div>`;
        break;
      case 'assign':
        body = `<div class="assign">${q.rows.map((r, i) => `<div class="arow" data-r="${i}"><div class="atext">${r.t}</div><div class="achoices">${q.choices.map(c => `<button class="ach" data-c="${esc(c)}">${c}</button>`).join('')}</div></div>`).join('')}</div>
          <div class="center"><button id="chk">Prüfen</button></div>`;
        break;
      case 'open':
        body = `<textarea id="open" rows="4" placeholder="Schreib in ganzen Sätzen …" spellcheck="false"></textarea>${umlautBar()}
          <div class="center"><button id="chk">Prüfen</button><button class="ghost" id="paper">✍️ Auf Papier geschrieben</button></div>`;
        break;
    }
    const qtext = q.type === 'gap' ? 'Ergänze die Lücken.' : q.q;
    const roLine = S.ro && q.ro ? `<p class="ro">${q.ro}</p>` : '';
    const title = sess.mode === 'test' ? '📝 Probetest' : sess.mode === 'err' ? '🔁 Meine Fehler' : sess.mode === 'mix' ? '🎲 Gemischt' : TOPICS.find(t => t.id === q.topic).icon + ' ' + TOPICS.find(t => t.id === q.topic).t;
    app.innerHTML = `<div class="bar-top"><button class="ghost" id="back">✕</button><span>${title}</span><span class="count">${sess.idx + 1} / ${n}</span></div>
      <div class="prog"><i style="width:${100 * sess.idx / n}%"></i></div>
      <div class="qcard ${q.fig ? 'withfig' : ''} ${q.big ? 'big' : ''}">
        ${fig ? `<div class="qfig">${fig}</div>` : ''}
        <div class="qmain">
          <div class="qhead"><p class="qtext">${qtext}</p><button class="ghost spk" id="spk" title="Vorlesen">🔊</button></div>${roLine}
          ${q.type === 'label' ? `<p class="hint">${S.art ? 'Schreib mit Artikel: der, die oder das.' : 'Am besten mit Artikel: der, die oder das.'}</p>` : ''}
          ${body}
          <div id="fb"></div>
        </div>
      </div>`;
    $('#back').onclick = () => { if (sess.idx === 0 || confirm('Aufhören? Dein Fortschritt bis hier ist gespeichert.')) home(); };
    $('#spk').onclick = () => speak(q.type === 'gap' ? q.q : q.q);
    if (!('speechSynthesis' in window)) $('#spk').remove();
    bindQ(q);
    window.scrollTo(0, 0);
    const first = app.querySelector('.qmain input[type=text], .qmain textarea');
    if (first && window.matchMedia('(pointer:fine)').matches) first.focus();
  }

  function bindQ(q) {
    const done = (score, st, html) => finish(q, score, st, html);
    switch (q.type) {
      case 'mc':
        app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          const i = +b.dataset.i, ok = i === q.a;
          lockOpts(); b.classList.add(ok ? 'right' : 'wrong');
          app.querySelector(`.opt[data-i="${q.a}"]`).classList.add('right');
          done(ok ? 1 : 0, ok ? 'ok' : 'no', ok ? '' : `Richtig ist: <b>${q.opts[q.a]}</b>`);
        });
        break;
      case 'tf':
        app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          const v = b.dataset.v === '1', ok = v === q.a;
          lockOpts(); b.classList.add(ok ? 'right' : 'wrong');
          app.querySelector(`.opt[data-v="${q.a ? 1 : 0}"]`).classList.add('right');
          done(ok ? 1 : 0, ok ? 'ok' : 'no', ok ? '' : `Die Aussage ist <b>${q.a ? 'richtig' : 'falsch'}</b>.`);
        });
        break;
      case 'tick':
        app.querySelectorAll('.tick').forEach(b => b.onclick = () => b.classList.toggle('on'));
        $('#chk').onclick = () => {
          const want = new Set(q.a); let hit = 0, bad = 0;
          app.querySelectorAll('.tick').forEach(b => {
            const i = +b.dataset.i, on = b.classList.contains('on'); b.disabled = true;
            if (want.has(i)) { b.classList.add(on ? 'right' : 'missed'); if (on) hit++; } else if (on) { b.classList.add('wrong'); bad++; }
          });
          const sc = Math.max(0, (hit - bad) / want.size);
          $('#chk').remove();
          done(sc, sc === 1 ? 'ok' : sc >= 0.5 ? 'almost' : 'no', sc === 1 ? '' : `Richtig sind: <b>${q.a.map(i => q.opts[i]).join(' · ')}</b>`);
        };
        break;
      case 'word': {
        const go = () => {
          const inp = $('#w'); const r = checkWord(inp.value, q.term);
          inp.disabled = true; inp.classList.add(r.st); $('#chk').remove();
          if (q.fig) app.querySelector('.mk').classList.add(r.st === 'no' ? 'bad' : 'good');
          done(PTS[r.st], r.st, r.msg);
        };
        $('#chk').onclick = go; $('#w').onkeydown = e => { if (e.key === 'Enter') go(); };
        break;
      }
      case 'gap': {
        const go = () => {
          const ins = [...app.querySelectorAll('.gapin')];
          const used = new Set(); let tot = 0;
          ins.forEach((inp, i) => {
            let st = 'no', gi = i;
            if (q.anyOrder) {
              let best = 'no', bi = -1;
              q.gaps.forEach((acc, j) => { if (used.has(j)) return; const s = checkGap(inp.value, acc); if (PTS[s] > PTS[best]) { best = s; bi = j; } });
              st = best; gi = bi; if (bi >= 0) used.add(bi);
            } else st = checkGap(inp.value, q.gaps[i]);
            inp.disabled = true; inp.classList.add(st); tot += PTS[st];
            void gi;
          });
          $('#chk').remove();
          const sol = q.q.replace(/___/g, (() => { let i = 0; return () => `<b>${q.gaps[i++][0]}</b>`; })());
          const sc = tot / q.gaps.length;
          done(sc, sc === 1 ? 'ok' : sc >= 0.5 ? 'almost' : 'no', sc === 1 ? '' : 'Richtig: ' + sol);
        };
        $('#chk').onclick = go;
        app.querySelectorAll('.gapin').forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') go(); });
        break;
      }
      case 'label': {
        app.querySelectorAll('.chip').forEach(c => c.onclick = () => {
          const ins = [...app.querySelectorAll('.lab')];
          let target = lastField && lastField.classList.contains('lab') && !lastField.value ? lastField : ins.find(x => !x.value);
          if (!target) return;
          target.value = c.textContent; c.disabled = true;
          const nxt = ins.find(x => !x.value); if (nxt) { nxt.focus(); lastField = nxt; }
        });
        app.querySelectorAll('.lab').forEach(inp => inp.addEventListener('input', () => {
          // give a word back to the bank if the field was cleared
          app.querySelectorAll('.chip:disabled').forEach(c => { if (![...app.querySelectorAll('.lab')].some(x => x.value === c.textContent)) c.disabled = false; });
        }));
        $('#chk').onclick = () => {
          let tot = 0; const notes = [];
          app.querySelectorAll('.lab').forEach((inp, i) => {
            const r = checkWord(inp.value, inp.dataset.k);
            inp.disabled = true; inp.classList.add(r.st); tot += PTS[r.st];
            const sol = inp.parentElement.querySelector('.sol');
            if (r.st !== 'ok') sol.innerHTML = '→ ' + name(inp.dataset.k);
            else if (!/der |die |das /i.test(inp.value.trim().slice(0, 4))) sol.innerHTML = '<small>(' + name(inp.dataset.k) + ')</small>';
            if (r.st === 'almost') notes.push(`${i + 1}: ${r.msg}`);
            const mk = app.querySelector(`.mk[data-key="${inp.dataset.k}"]`); if (mk) mk.classList.add(r.st === 'no' ? 'bad' : 'good');
          });
          app.querySelectorAll('.chip').forEach(c => c.disabled = true);
          $('#chk').remove();
          const sc = tot / q.keys.length;
          done(sc, sc === 1 ? 'ok' : sc >= 0.5 ? 'almost' : 'no', `${Math.round(tot * 2) / 2} von ${q.keys.length} richtig.` + (notes.length ? '<br>' + notes.join('<br>') : ''));
        };
        break;
      }
      case 'find':
        app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          const ok = b.dataset.k === q.target;
          lockOpts(); b.classList.add(ok ? 'right' : 'wrong');
          app.querySelector(`.opt[data-k="${q.target}"]`).classList.add('right');
          app.querySelector(`.mk[data-key="${q.target}"]`).classList.add('good');
          if (!ok) app.querySelector(`.mk[data-key="${b.dataset.k}"]`).classList.add('bad');
          done(ok ? 1 : 0, ok ? 'ok' : 'no', ok ? '' : `<b>${cap(name(q.target))}</b> ist Nummer ${q.keys.indexOf(q.target) + 1}. Nummer ${b.textContent} ist <b>${name(b.dataset.k)}</b>.`);
        });
        app.querySelectorAll('.mk').forEach(g => { g.style.cursor = 'pointer'; g.onclick = () => { const b = app.querySelector(`.opt[data-k="${g.dataset.key}"]`); if (b && !b.disabled) b.click(); }; });
        break;
      case 'assign':
        app.querySelectorAll('.ach').forEach(b => b.onclick = () => {
          b.parentElement.querySelectorAll('.ach').forEach(x => x.classList.remove('on')); b.classList.add('on');
        });
        $('#chk').onclick = () => {
          let tot = 0;
          app.querySelectorAll('.arow').forEach(row => {
            const r = q.rows[+row.dataset.r]; const on = row.querySelector('.ach.on');
            row.querySelectorAll('.ach').forEach(x => { x.disabled = true; if (x.dataset.c === r.a) x.classList.add(on === x ? 'right' : 'missed'); });
            if (on && on.dataset.c === r.a) tot++; else if (on) on.classList.add('wrong');
          });
          $('#chk').remove();
          const sc = tot / q.rows.length;
          done(sc, sc === 1 ? 'ok' : sc >= 0.5 ? 'almost' : 'no', `${tot} von ${q.rows.length} richtig.`);
        };
        break;
      case 'open': {
        const show = found => {
          const n = found.filter(Boolean).length;
          const sc = n / q.ideas.length;
          return [sc, sc === 1 ? 'ok' : sc >= 0.5 ? 'almost' : 'no',
            `<ul class="ideas">${q.ideas.map((d, i) => `<li class="${found[i] ? 'y' : 'n'}">${found[i] ? '✔' : '✘'} ${d.l}</li>`).join('')}</ul>
             <p class="model"><b>Musterantwort:</b> ${q.model}</p>`];
        };
        $('#chk').onclick = () => {
          const ta = $('#open'); const t = norm(ta.value);
          if (t.length < 3) { ta.focus(); ta.classList.add('shake'); setTimeout(() => ta.classList.remove('shake'), 400); return; }
          ta.disabled = true; $('#chk').parentElement.remove();
          const [sc, st, html] = show(q.ideas.map(d => d.re.test(t)));
          done(sc, st, '<p>Das habe ich in deiner Antwort gefunden:</p>' + html + '<p class="small">Der Computer sucht nur nach Stichwörtern. Lies die Musterantwort und vergleiche selbst.</p>');
        };
        $('#paper').onclick = () => {
          $('#open').disabled = true; $('#chk').parentElement.remove();
          const fb = $('#fb');
          fb.innerHTML = `<div class="fbox"><p class="model"><b>Musterantwort:</b> ${q.model}</p>
            <p>Was hattest du auf deinem Blatt? Tippe an:</p>
            <div class="ticks">${q.ideas.map((d, i) => `<button class="tick" data-i="${i}"><span class="box"></span>${d.l}</button>`).join('')}</div>
            <div class="center"><button id="selfok">Fertig</button></div></div>`;
          fb.querySelectorAll('.tick').forEach(b => b.onclick = () => b.classList.toggle('on'));
          $('#selfok').onclick = () => {
            const found = [...fb.querySelectorAll('.tick')].map(b => b.classList.contains('on'));
            const [sc, st, html] = show(found);
            done(sc, st, html);
          };
        };
        break;
      }
    }
  }
  function lockOpts() { app.querySelectorAll('.opt').forEach(b => { b.disabled = true; }); }

  const HEAD = { ok: ['🎉 Richtig!', 'Super!', 'Genau!', 'Prima!'], almost: ['🙂 Fast richtig!'], no: ['💡 Noch nicht ganz.'] };
  function finish(q, score, st, html) {
    const s = store.stats[q.id] || { r: 0, w: 0 };
    if (score === 1) s.r++; else s.w++;
    s.last = score === 1 ? 1 : score; store.stats[q.id] = s; save();
    sess.res.push({ q, score, pts: points(q) });
    if (sess.mode !== 'test' && score < 1 && !sess.again.has(q.id)) {
      sess.again.add(q.id);
      sess.list.splice(Math.min(sess.list.length, sess.idx + 4), 0, q);
    }
    const head = HEAD[st][Math.floor(Math.random() * HEAD[st].length)];
    const ex = q.ex && st !== 'ok' ? `<p class="ex">${q.ex}</p>` : (q.ex && q.type === 'mc' && st === 'ok' && /<b>/.test(q.ex) ? `<p class="ex">${q.ex}</p>` : '');
    const exro = S.ro && q.exro && st !== 'ok' ? `<p class="ro">${q.exro}</p>` : '';
    const last = sess.idx === sess.list.length - 1;
    $('#fb').innerHTML = `<div class="fbox ${st}"><p class="fhead">${head}</p>${html ? `<div>${html}</div>` : ''}${ex}${exro}
      <div class="center"><button id="next">${last ? 'Ergebnis ansehen' : 'Weiter →'}</button></div></div>`;
    const nx = $('#next'); nx.onclick = next; nx.focus({ preventScroll: true });
    $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function next() {
    sess.idx++;
    if (sess.idx >= sess.list.length) result(); else showQ();
  }

  /* ---------- result ---------- */
  function result() {
    const test = sess.mode === 'test';
    // count each question once (its first try)
    const seen = new Set(), first = [];
    sess.res.forEach(r => { if (!seen.has(r.q.id)) { seen.add(r.q.id); first.push(r); } });
    const got = first.reduce((a, r) => a + r.score * r.pts, 0), max = first.reduce((a, r) => a + r.pts, 0);
    const pct = max ? Math.round(100 * got / max) : 0;
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
    const msg = pct >= 90 ? 'Ausgezeichnet! Du bist bereit.' : pct >= 70 ? 'Sehr gut! Noch ein paar Sachen wiederholen.' : pct >= 40 ? 'Gut gemacht. Wiederhole die Themen unten.' : 'Weiter üben – Schritt für Schritt wird es leichter.';
    const byTopic = {};
    first.forEach(r => { const t = r.q.topic; byTopic[t] = byTopic[t] || [0, 0]; byTopic[t][0] += r.score * r.pts; byTopic[t][1] += r.pts; });
    const weak = Object.keys(byTopic).filter(t => byTopic[t][0] / byTopic[t][1] < 0.8);
    app.innerHTML = `<div class="result">
      <h2>${test ? '📝 Probetest – Ergebnis' : 'Fertig!'}</h2>
      <div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <p class="score">${test ? `<b>${Math.round(got * 2) / 2}</b> von <b>${max}</b> Punkten · ` : ''}<b>${pct}%</b></p>
      <p>${msg}</p>
      ${test ? `<table class="tbl">${Object.keys(byTopic).map(t => { const T0 = TOPICS.find(x => x.id === t); return `<tr><td>${T0.icon} ${T0.t}</td><td>${Math.round(byTopic[t][0] * 2) / 2} / ${byTopic[t][1]}</td></tr>`; }).join('')}</table>` : ''}
      ${weak.length ? `<p><b>Noch einmal lernen:</b></p><div class="tbtns wrap">${weak.map(t => { const T0 = TOPICS.find(x => x.id === t); return `<button class="ghost" data-learn="${t}">📖 ${T0.t}</button>`; }).join('')}</div>` : ''}
      <div class="center"><button id="again">🔄 Noch einmal</button><button class="ghost" id="home">🏠 Start</button></div></div>`;
    $('#home').onclick = home;
    $('#again').onclick = () => { if (test) startTest(); else if (sess.mode === 'topic') startTopic(sess.tid); else if (sess.mode === 'err' && mistakes().length) startSession('err', shuffle(mistakes()).slice(0, 15)); else startSession('mix', shuffle(Q.filter(q => !q.big)).slice(0, 15)); };
    app.querySelectorAll('[data-learn]').forEach(b => b.onclick = () => learn(b.dataset.learn));
    window.scrollTo(0, 0);
  }

  window.SCI_APP = { checkWord, checkGap, norm, startSession, byId, home };
  home();
})();
