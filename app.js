{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('mid:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('mid:' + k, JSON.stringify(v)); } catch {} }
};
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

const LEVELS = [1, 2, 3, 4, 5, 6];
const LVN = { 1: WORDS.length, 2: 143, 3: 298, 4: 598, 5: 1298, 6: 2500 };
const TOTAL = LEVELS.reduce((s, l) => s + LVN[l], 0);
const LV = { 1: WORDS.map(([h, p, a, c]) => ({ id: h + '|' + p, h, p, a, c, l: 1 })) };
const W = LV[1];
const loading = {};
function loadLv(l) {
  if (LV[l]) return Promise.resolve(LV[l]);
  return loading[l] ||= fetch(`hsk/hsk${l}.json?v=2`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => (LV[l] = d.map(([h, p, a]) => ({ id: l + ':' + h + '|' + p, h, p, a, c: 'hsk' + l, l }))))
    .catch(e => { delete loading[l]; throw e; });
}
let known = new Set(store.get('known', []));
const saveKnown = () => store.set('known', [...known]);
const knownIn = l => { let n = 0; for (const id of known) if (l === 1 ? !/^\d:/.test(id) : id.startsWith(l + ':')) n++; return n; };

/* ---------- pinyin & nada ---------- */
const TM = { 1: 'āēīōūǖ', 2: 'áéíóúǘ', 3: 'ǎěǐǒǔǚ', 4: 'àèìòùǜ' };
const tone = s => { for (const t in TM) for (const c of TM[t]) if (s.includes(c)) return +t; return 5; };
const syl = p => p.split(/[\s-]+/);
const showPy = p => p.split(' ').map(w => w.split('-').map((s, i) => i && /^[aeoāáǎàēéěèōóǒò]/.test(s) ? "'" + s : s).join('')).join(' ');
const pyHTML = p => p.split(' ').map(w => w.split('-').map((s, i) => `<span class="t${tone(s)}">${i && /^[aeoāáǎàēéěèōóǒò]/.test(s) ? "'" : ''}${esc(s)}</span>`).join('')).join(' ');
const han = (h, p) => {
  const ss = syl(p), cs = [...h];
  if (ss.length !== cs.length) return `<span class="t${tone(ss[0])}">${esc(h)}</span>`;
  return cs.map((c, i) => `<span class="t${tone(ss[i])}">${esc(c)}</span>`).join('');
};

/* ---------- suara ---------- */
const ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const playBtn = (t, label) => `<button class="play" type="button" data-say="${esc(t)}" aria-label="Dengar ${esc(label || t)}">${ICON}</button>`;
let voice = null, warned = false;
const tts = 'speechSynthesis' in window;
const pickVoice = () => { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^(zh|cmn)/i.test(v.lang)) || null; } catch {} };
if (tts) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch {} }
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); }
function say(text, rate = 0.8) {
  if (!tts) { toast('Peramban ini tidak mendukung suara.'); return; }
  try {
    if (!voice) pickVoice();
    if (!voice && !warned) { warned = true; toast('Suara Mandarin belum terpasang di perangkat ini; hasil ucapan mungkin kurang tepat.'); }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = rate;
    speechSynthesis.speak(u);
  } catch { toast('Suara tidak dapat diputar.'); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.stopPropagation(); say(b.dataset.say); }
});

/* ---------- routing ---------- */
const VIEWS = ['beranda', 'pinyin', 'kosakata', 'kartu', 'kuis', 'pelajaran', 'angka'];
const rendered = {};
function route() {
  const h = location.hash.slice(1);
  const v = VIEWS.includes(h) ? h : 'beranda';
  $$('main > section').forEach(s => s.hidden = s.id !== 'v-' + v);
  $$('#nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const cur = $(`#nav a[href="#${v}"]`); if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  window.scrollTo(0, 0);
  if (v === 'beranda') renderHome();
  if (!rendered[v]) { rendered[v] = true; INIT[v] && INIT[v](); }
  if (v === 'kosakata') renderList(true);
  if (v === 'kartu') buildDeck();
}
addEventListener('hashchange', route);
document.addEventListener('click', e => { const a = e.target.closest('[data-lv]'); if (a) { lvl = +a.dataset.lv; if (location.hash === '#kosakata') renderList(true); } });

/* ---------- beranda ---------- */
const PATH = [
  ['拼', 'pinyin', 'Pinyin & nada', 'Bunyi dasar dan empat nada'],
  ['词', 'kosakata', 'Kosakata', 'HSK 1 sampai HSK 6'],
  ['卡', 'kartu', 'Kartu hafalan', 'Ulangi sampai hafal'],
  ['课', 'pelajaran', 'Pelajaran', 'Enam dialog sehari-hari'],
  ['考', 'kuis', 'Kuis', 'Uji kemampuan Anda']
];
function dayWord() { const d = new Date(); const n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); return W[n % W.length]; }
function renderHome() {
  const done = store.get('lessons', []);
  const best = store.get('best', null);
  const pin = store.get('pinyinDone', false);
  const doneMap = { pinyin: pin, kosakata: knownIn(1) >= 30, kartu: knownIn(1) >= 75, pelajaran: done.length >= LESSONS.length, kuis: best != null && best >= 8 };
  $('#path').innerHTML = PATH.map(([z, id, t, s]) => `<li class="${doneMap[id] ? 'done' : ''}"><a href="#${id}"><span class="hz">${z}</span><b>${t}</b><span>${s}</span></a></li>`).join('');
  const pct = known.size / TOTAL * 100;
  $('#stats').innerHTML = `
    <div class="stat"><b>${known.size.toLocaleString('id-ID')}</b><span>dari ${TOTAL.toLocaleString('id-ID')} kata HSK 1–6 sudah hafal</span><div class="bar"><i style="width:${pct}%"></i></div></div>
    <div class="stat"><b>${done.length}/${LESSONS.length}</b><span>pelajaran selesai</span><div class="bar"><i style="width:${done.length / LESSONS.length * 100}%"></i></div></div>
    <div class="stat"><b>${best == null ? '–' : best + '/10'}</b><span>skor kuis terbaik</span><div class="bar"><i style="width:${(best || 0) * 10}%"></i></div></div>`;
  $('#levels').innerHTML = LEVELS.map(l => { const k = knownIn(l); return `<a class="lvrow" href="#kosakata" data-lv="${l}"><b>HSK ${l}</b><span class="bar"><i style="width:${k / LVN[l] * 100}%"></i></span><span>${k.toLocaleString('id-ID')} / ${LVN[l].toLocaleString('id-ID')}</span></a>`; }).join('');
  const w = dayWord();
  $('#today').innerHTML = `<p class="muted">Kata hari ini</p><span class="hz">${han(w.h, w.p)}</span><p><b>${pyHTML(w.p)}</b> · ${esc(w.a)}</p>${playBtn(w.h)}`;
}

/* ---------- halaman pinyin ---------- */
const CONTOUR = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2], [.45, 1], [1, 4]], 4: [[0, 5], [1, 1]], 5: [[.4, 3], [.6, 3]] };
const TONEINFO = [
  [1, 'mā', '妈', 'ibu', 'Datar dan tinggi, seperti menahan nada "laaa".'],
  [2, 'má', '麻', 'rami', 'Naik, seperti bertanya "hah?"'],
  [3, 'mǎ', '马', 'kuda', 'Turun rendah lalu naik sedikit.'],
  [4, 'mà', '骂', 'memarahi', 'Turun tajam, seperti membentak "tidak!"'],
  [5, 'ma', '吗', 'partikel tanya', 'Netral: ringan, pendek, tanpa tekanan.']
];
const contourSVG = t => {
  const pts = CONTOUR[t].map(([x, y]) => `${20 + x * 160},${70 - (y - 1) * 14}`).join(' ');
  const grid = [1, 2, 3, 4, 5].map(l => `<line x1="10" x2="190" y1="${70 - (l - 1) * 14}" y2="${70 - (l - 1) * 14}" stroke="var(--line)" stroke-width="1"/>`).join('');
  return `<svg viewBox="0 0 200 80" aria-hidden="true">${grid}<polyline points="${pts}" fill="none" stroke="var(--t${t})" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
const HARD = ['zh', 'ch', 'sh', 'r', 'z', 'c', 'q', 'x', 'j'];
let drill = { set: null, t: 0, ok: 0, n: 0, done: false };
function newDrill() {
  const s = TONESETS[Math.floor(Math.random() * TONESETS.length)];
  drill.set = s; drill.t = 1 + Math.floor(Math.random() * 4); drill.done = false;
  $('#d-info').textContent = `Suku kata "${s[0]}". Dengarkan, lalu pilih nadanya.`;
  $('#d-opts').innerHTML = [1, 2, 3, 4].map(t => `<button class="opt" type="button" data-t="${t}"><span class="t${t}">Nada ${t}</span></button>`).join('');
  $('#d-fb').textContent = ''; $('#d-fb').className = 'fb';
}
const INIT_PINYIN = () => {
  $('#tones').innerHTML = TONEINFO.map(([t, py, h, a, d]) => `<button class="tone t${t}" type="button" data-say="${h}">${contourSVG(t)}<span class="py">${py}</span><span class="hz">${h}</span><p><b>${t === 5 ? 'Netral' : 'Nada ' + t}</b> · ${a}</p><p>${d}</p></button>`).join('');
  $('#ini').innerHTML = INITIALS.map(([l, h, p, tip]) => `<button class="cell${HARD.includes(l) ? ' hard' : ''}" type="button" data-say="${h}"><span class="l">${l}</span><span><span class="hz t${tone(p)}">${h}</span> ${p}<small>${esc(tip)}</small></span></button>`).join('');
  $('#fin').innerHTML = FINALS.map(([f, d]) => `<div class="cell"><span class="l">${f}</span><small>dibaca: ${esc(d)}</small></div>`).join('');
  $('#d-play').innerHTML = ICON;
  $('#d-play').onclick = () => drill.set && say(drill.set[1][drill.t - 1], 0.7);
  $('#d-opts').onclick = e => {
    const b = e.target.closest('.opt'); if (!b || drill.done) return;
    const t = +b.dataset.t, s = drill.set; drill.done = true; drill.n++;
    const right = t === drill.t; if (right) drill.ok++;
    $$('#d-opts .opt').forEach(o => { o.disabled = true; if (+o.dataset.t === drill.t) o.classList.add('ok'); else if (o === b) o.classList.add('no'); });
    const fb = $('#d-fb'); fb.className = 'fb ' + (right ? 'ok' : 'no');
    fb.textContent = (right ? 'Benar! ' : 'Belum tepat. ') + `${s[1][drill.t - 1]} = ${s[0]} nada ${drill.t} (${s[2][drill.t - 1]}).`;
    $('#d-score').textContent = `Benar ${drill.ok} dari ${drill.n}`;
    if (drill.n >= 5) store.set('pinyinDone', true);
    setTimeout(newDrill, 1800);
  };
  newDrill();
};

/* ---------- kosakata ---------- */
let lvl = 1, cat = 'semua', shown = 120;
const LVLABEL = l => l === 'all' ? 'Semua level' : 'HSK ' + l;
const catOpts = () => `<optgroup label="HSK 1 per kategori"><option value="1:semua">HSK 1 · semua (${LVN[1]} kata)</option>` + Object.entries(CATS).map(([k, v]) => `<option value="1:${k}">HSK 1 · ${v}</option>`).join('') + `</optgroup><optgroup label="Level lanjutan">` + LEVELS.slice(1).map(l => `<option value="${l}">HSK ${l} (${LVN[l].toLocaleString('id-ID')} kata)</option>`).join('') + '</optgroup>';
async function getPool(v) {
  const [l, c = 'semua'] = String(v).split(':');
  const ws = await loadLv(+l);
  return c === 'semua' ? ws : ws.filter(w => w.c === c);
}
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü/g, 'u').toLowerCase().replace(/[\s'-]/g, '');
function filtered() {
  const raw = $('#q').value.trim(), q = norm(raw);
  const base = lvl === 'all' ? LEVELS.flatMap(l => LV[l] || []) : (LV[lvl] || []);
  return base.filter(w => (lvl !== 1 || cat === 'semua' || w.c === cat) && (!q || w.h.includes(raw) || norm(w.p).includes(q) || norm(w.a).includes(q)));
}
const wordRow = w => `
    <div class="word${known.has(w.id) ? ' known' : ''}">
      ${playBtn(w.h)}
      <div><span class="hz">${han(w.h, w.p)}</span> <span class="py">${pyHTML(w.p)}</span><div class="ar">${esc(w.a)}</div></div>
      <button class="mark" type="button" data-id="${esc(w.id)}" aria-pressed="${known.has(w.id)}" aria-label="Tandai ${esc(w.h)} sudah hafal">${CHECK}</button>
    </div>`;
let listTok = 0;
async function renderList(reset) {
  if (reset) shown = 120;
  const tok = ++listTok;
  const need = lvl === 'all' ? LEVELS : [lvl];
  if (need.some(l => !LV[l])) {
    $('#list').innerHTML = '<p class="empty">Memuat kosakata…</p>';
    try { await Promise.all(need.map(loadLv)); } catch { $('#list').innerHTML = '<p class="empty">Gagal memuat kosakata. Periksa koneksi lalu coba lagi.</p>'; return; }
    if (tok !== listTok) return;
  }
  $$('#lvchips .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.l === String(lvl)));
  $('#chips').hidden = lvl !== 1;
  const list = filtered();
  const total = lvl === 'all' ? known.size : knownIn(lvl);
  $('#cnt').textContent = `${list.length.toLocaleString('id-ID')} kata · ${total.toLocaleString('id-ID')} hafal`;
  $('#list').innerHTML = list.length ? list.slice(0, shown).map(wordRow).join('') : '<p class="empty">Tidak ada kata yang cocok.</p>';
  const more = $('#more');
  more.hidden = list.length <= shown;
  more.textContent = `Tampilkan lebih banyak (${(list.length - shown).toLocaleString('id-ID')} lagi)`;
}
const INIT_KOSAKATA = () => {
  $('#lvchips').innerHTML = [...LEVELS, 'all'].map(l => `<button class="chip" type="button" data-l="${l}">${LVLABEL(l)}</button>`).join('');
  $('#lvchips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; lvl = b.dataset.l === 'all' ? 'all' : +b.dataset.l; renderList(true); };
  $('#chips').innerHTML = [['semua', 'Semua'], ...Object.entries(CATS)].map(([k, v]) => `<button class="chip" type="button" data-c="${k}" aria-pressed="${k === cat}">${v}</button>`).join('');
  $('#chips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('#chips .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); renderList(true); };
  let t; $('#q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => renderList(true), 150); });
  $('#more').onclick = () => { shown += 240; renderList(); };
  $('#list').onclick = e => {
    const b = e.target.closest('.mark'); if (!b) return;
    const id = b.dataset.id; known.has(id) ? known.delete(id) : known.add(id); saveKnown();
    b.setAttribute('aria-pressed', known.has(id)); b.closest('.word').classList.toggle('known', known.has(id));
    const total = lvl === 'all' ? known.size : knownIn(lvl);
    $('#cnt').textContent = `${filtered().length.toLocaleString('id-ID')} kata · ${total.toLocaleString('id-ID')} hafal`;
  };
};
addEventListener('claude:export', e => e.detail.setRows('#list', filtered().map(w => ({ Level: 'HSK ' + w.l, Hanzi: w.h, Pinyin: showPy(w.p), Arti: w.a, Hafal: known.has(w.id) ? 'ya' : 'belum' }))));

/* ---------- kartu hafalan ---------- */
let deck = [], flipped = false, deckTotal = 0, deckTok = 0;
async function buildDeck() {
  const tok = ++deckTok;
  $('#fc').className = 'fc'; $('#fc').innerHTML = '<p class="hint">Memuat kartu…</p>';
  let ws;
  try { ws = await getPool($('#fcat').value); } catch { $('#fc').innerHTML = '<p class="hint">Gagal memuat kartu. Coba lagi.</p>'; return; }
  if (tok !== deckTok) return;
  if ($('#fonly').checked) ws = ws.filter(w => !known.has(w.id));
  deck = shuffle(ws); deckTotal = deck.length; flipped = false; drawCard();
}
function drawCard() {
  const fc = $('#fc');
  const done = deckTotal - deck.length;
  $('#fbar').style.width = (deckTotal ? done / deckTotal * 100 : 100) + '%';
  $('#fpos').textContent = deckTotal ? `${done.toLocaleString("id-ID")} dari ${deckTotal.toLocaleString("id-ID")} kartu` : '';
  ['#f-again', '#f-know', '#f-flip'].forEach(s => $(s).disabled = !deck.length);
  if (!deck.length) {
    fc.className = 'fc'; fc.innerHTML = `<div><p class="hz">好</p><p class="ar">${deckTotal ? 'Semua kartu di tumpukan ini sudah selesai.' : 'Tidak ada kartu: semua kata di pilihan ini sudah hafal.'}</p><button class="btn gold" type="button" id="f-re">Ulangi tumpukan</button></div>`;
    $('#f-re').onclick = e => { e.stopPropagation(); if (!deckTotal) $('#fonly').checked = false; buildDeck(); };
    return;
  }
  const w = deck[0];
  fc.className = 'fc' + (flipped ? ' back' : '');
  fc.innerHTML = `${playBtn(w.h)}<div><div class="hz">${esc(w.h)}</div>${flipped ? `<p class="py">${esc(showPy(w.p))}</p><p class="ar">${esc(w.a)}</p>` : '<p class="hint">Apa artinya? Ketuk untuk membalik.</p>'}</div>`;
  $('#f-flip').textContent = flipped ? 'Tutup kartu' : 'Balik kartu';
}
function flip() { if (!deck.length) return; flipped = !flipped; drawCard(); if (flipped) say(deck[0].h); }
function answer(k) {
  if (!deck.length) return;
  const w = deck.shift();
  if (k) { known.add(w.id); saveKnown(); }
  else { deck.splice(Math.min(deck.length, 3 + Math.floor(Math.random() * 3)), 0, w); deckTotal++; }
  flipped = false; drawCard();
}
const INIT_KARTU = () => {
  $('#fcat').innerHTML = catOpts();
  $('#fcat').onchange = buildDeck; $('#fonly').onchange = buildDeck;
  $('#fc').onclick = flip;
  $('#f-flip').onclick = flip;
  $('#f-know').onclick = () => answer(true);
  $('#f-again').onclick = () => answer(false);
  addEventListener('keydown', e => {
    if ($('#v-kartu').hidden || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') answer(true);
    else if (e.key === 'ArrowLeft') answer(false);
  });
};

/* ---------- kuis ---------- */
let quiz = null;
const KIND = ['h2a', 'a2h', 'ear', 'py'];
const slim = w => ({ id: w.id, h: w.h, p: w.p, a: w.a });
async function startQuiz() {
  const mode = $('#qmode').value, v = $('#qcat').value;
  $('#quiz').innerHTML = '<p class="empty">Menyiapkan soal…</p>';
  let pool, all;
  try { pool = await getPool(v); all = await loadLv(+String(v).split(':')[0]); } catch { $('#quiz').innerHTML = '<p class="empty">Gagal memuat soal. Coba lagi.</p>'; return; }
  if (pool.length < 10) pool = all;
  const qs = pick(pool, 10).map(w => {
    const kind = mode === 'mix' ? KIND[Math.floor(Math.random() * 4)] : mode;
    const same = all.filter(x => x !== w && x.a !== w.a && x.p !== w.p && x.h !== w.h);
    const near = same.filter(x => x.c === w.c && w.l === 1);
    const wrong = pick(near.length >= 3 ? near : same, 3);
    return { w: slim(w), kind, opts: shuffle([w, ...wrong]).map(slim), pick: null };
  });
  quiz = { qs, cur: 0, score: 0, lv: LVLABEL(+String(v).split(':')[0]) };
  drawQuiz();
}
function drawQuiz() {
  const box = $('#quiz');
  if (!quiz) { box.innerHTML = '<div class="result"><p class="hz" style="font-size:80px;color:var(--red);margin:0">考</p><p>Pilih jenis soal dan level di atas, lalu tekan <b>Mulai kuis baru</b>.</p></div>'; return; }
  if (quiz.cur >= quiz.qs.length) {
    const best = store.get('best', null);
    if (best == null || quiz.score > best) store.set('best', quiz.score);
    const miss = quiz.qs.filter(q => q.pick !== q.w.id).map(q => q.w);
    const msg = quiz.score >= 9 ? 'Luar biasa!' : quiz.score >= 7 ? 'Bagus sekali!' : quiz.score >= 5 ? 'Lumayan, terus berlatih.' : 'Ayo ulangi dengan kartu hafalan.';
    box.innerHTML = `<div class="result"><b class="n">${quiz.score}/10</b><p><b>${msg}</b> ${esc(quiz.lv || '')} · Skor terbaik: ${Math.max(best ?? 0, quiz.score)}/10.</p>
      ${miss.length ? `<p class="muted">Kata yang perlu diulang:</p><div class="miss">${miss.map(w => `<div class="word">${playBtn(w.h)}<div><span class="hz">${han(w.h, w.p)}</span> <span class="py">${pyHTML(w.p)}</span><div class="ar">${esc(w.a)}</div></div><span></span></div>`).join('')}</div>` : ''}
      <button class="btn" type="button" id="qagain">Kuis lagi</button></div>`;
    $('#qagain').onclick = startQuiz;
    return;
  }
  const q = quiz.qs[quiz.cur], w = q.w;
  const prompt = {
    h2a: `<div class="hz">${han(w.h, w.p)}</div><p>Apa arti kata ini?</p>`,
    a2h: `<div class="big">${esc(w.a)}</div><p>Pilih hanzi yang tepat.</p>`,
    ear: `<button class="play big" type="button" data-say="${esc(w.h)}" aria-label="Putar suara">${ICON}</button><p>Dengarkan, lalu pilih hanzi yang tepat.</p>`,
    py: `<div class="hz">${esc(w.h)}</div><p>Bagaimana pinyinnya?</p>`
  }[q.kind];
  const label = x => q.kind === 'h2a' ? esc(x.a) : q.kind === 'py' ? esc(showPy(x.p)) : esc(x.h);
  const hzOpt = q.kind === 'a2h' || q.kind === 'ear';
  box.innerHTML = `<div class="qhead"><span>${esc(quiz.lv || '')} · soal ${quiz.cur + 1} dari 10</span><span>Skor ${quiz.score}</span></div>
    <div class="fc-bar"><div style="width:${quiz.cur * 10}%"></div></div>
    <div class="qprompt">${prompt}</div>
    <div class="opts">${q.opts.map(o => `<button class="opt${hzOpt ? ' hz' : ''}" type="button" data-id="${esc(o.id)}">${label(o)}</button>`).join('')}</div>
    <p class="fb" id="qfb" aria-live="polite"></p>
    <div class="btns center"><button class="btn" type="button" id="qnext" hidden>Soal berikutnya</button></div>`;
  if (q.kind === 'ear' && q.pick == null) setTimeout(() => say(w.h), 250);
  if (q.pick != null) showAnswer();
  box.querySelector('.opts').onclick = e => {
    const b = e.target.closest('.opt'); if (!b || q.pick != null) return;
    q.pick = b.dataset.id; if (q.pick === w.id) quiz.score++;
    showAnswer(); say(w.h);
  };
  $('#qnext').onclick = () => { quiz.cur++; drawQuiz(); };
}
function showAnswer() {
  const q = quiz.qs[quiz.cur], w = q.w, right = q.pick === w.id;
  $$('#quiz .opt').forEach(o => { o.disabled = true; const id = o.dataset.id; if (id === w.id) o.classList.add('ok'); else if (id === q.pick) o.classList.add('no'); });
  const fb = $('#qfb'); fb.className = 'fb ' + (right ? 'ok' : 'no');
  fb.innerHTML = `${right ? 'Benar!' : 'Belum tepat.'} <span class="hz">${han(w.h, w.p)}</span> ${pyHTML(w.p)} = ${esc(w.a)}`;
  $('#qnext').hidden = false; $('#qnext').textContent = quiz.cur === 9 ? 'Lihat hasil' : 'Soal berikutnya'; $('#qnext').focus();
}
const INIT_KUIS = () => {
  $('#qcat').innerHTML = catOpts();
  $('#qstart').onclick = startQuiz;
  drawQuiz();
};

/* ---------- pelajaran ---------- */
let lessonId = store.get('lesson', LESSONS[0].id);
function drawLessons() {
  const done = store.get('lessons', []);
  $('#ltabs').innerHTML = LESSONS.map((l, i) => `<button class="ltab${done.includes(l.id) ? ' done' : ''}" role="tab" type="button" data-id="${l.id}" aria-selected="${l.id === lessonId}"><span class="dot">${done.includes(l.id) ? '✓' : i + 1}</span>${esc(l.title)}</button>`).join('');
  const l = LESSONS.find(x => x.id === lessonId) || LESSONS[0];
  const isDone = done.includes(l.id);
  $('#lesson').innerHTML = `<h2>${esc(l.title)}</h2><p>${esc(l.intro)}</p>
    <div class="toggle"><label class="chk"><input type="checkbox" id="showpy" ${store.get('showpy', true) ? 'checked' : ''}> Tampilkan pinyin</label><label class="chk"><input type="checkbox" id="showar" ${store.get('showar', true) ? 'checked' : ''}> Tampilkan terjemahan</label></div>
    <div class="dlg">${l.dialog.map(([s, h, p, a]) => `<div class="line ${s}"><span class="who">${s}</span><div><span class="hz">${esc(h)}</span><div class="py">${esc(p)}</div><div class="ar">${esc(a)}</div></div>${playBtn(h, a)}</div>`).join('')}</div>
    <div class="btns"><button class="btn line" type="button" id="lplay">Putar seluruh dialog</button></div>
    <h3>Catatan tata bahasa</h3>
    <div class="gram">${l.grammar.map(([t, d]) => `<div><b>${esc(t)}</b><br>${esc(d)}</div>`).join('')}</div>
    <div class="btns"><button class="btn ${isDone ? 'line' : 'gold'}" type="button" id="ldone">${isDone ? 'Tandai belum selesai' : 'Tandai selesai'}</button></div>`;
  applyToggles();
  $('#showpy').onchange = e => { store.set('showpy', e.target.checked); applyToggles(); };
  $('#showar').onchange = e => { store.set('showar', e.target.checked); applyToggles(); };
  $('#ldone').onclick = () => {
    const d = new Set(store.get('lessons', []));
    d.has(l.id) ? d.delete(l.id) : d.add(l.id); store.set('lessons', [...d]);
    if (!isDone) { const next = LESSONS[LESSONS.indexOf(l) + 1]; if (next) { lessonId = next.id; store.set('lesson', lessonId); toast('Pelajaran selesai. Lanjut ke: ' + next.title); } }
    drawLessons();
  };
  $('#lplay').onclick = () => {
    if (!tts) return toast('Peramban ini tidak mendukung suara.');
    try { speechSynthesis.cancel(); l.dialog.forEach(([, h]) => { const u = new SpeechSynthesisUtterance(h); u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = .8; speechSynthesis.speak(u); }); } catch {}
  };
}
function applyToggles() {
  const py = $('#showpy')?.checked, ar = $('#showar')?.checked;
  $$('#lesson .line .py').forEach(e => e.hidden = !py);
  $$('#lesson .line .ar').forEach(e => e.hidden = !ar);
}
const INIT_PELAJARAN = () => {
  $('#ltabs').onclick = e => { const b = e.target.closest('.ltab'); if (!b) return; lessonId = b.dataset.id; store.set('lesson', lessonId); drawLessons(); };
  drawLessons();
};

/* ---------- angka ---------- */
const D = '零一二三四五六七八九', U = ['', '十', '百', '千'];
const PY = { 零: 'líng', 一: 'yī', 二: 'èr', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān', 万: 'wàn' };
function sec(n, lead) {
  let out = '', zero = false, started = false;
  for (let i = 3; i >= 0; i--) {
    const d = Math.floor(n / 10 ** i) % 10;
    if (!d) { if (started) zero = true; continue; }
    if (zero) { out += '零'; zero = false; }
    if (!(i === 1 && d === 1 && !started && lead)) out += D[d];
    out += U[i]; started = true;
  }
  return out;
}
function zhNum(n) {
  if (n === 0) return '零';
  if (n < 10000) return sec(n, true);
  const hi = Math.floor(n / 10000), lo = n % 10000;
  let out = sec(hi, true) + '万';
  if (lo) out += (lo < 1000 ? '零' : '') + sec(lo, false);
  return out;
}
const numPy = z => [...z].map(c => PY[c]).join(' ');
function drawNum() {
  const raw = $('#num').value, n = Math.floor(Number(raw));
  const out = $('#numout');
  if (raw === '' || !Number.isFinite(n) || n < 0 || n > 99999999) { out.innerHTML = '<div><p style="color:#fff">Masukkan angka 0 sampai 99.999.999.</p></div>'; return; }
  const z = zhNum(n);
  out.innerHTML = `${playBtn(z)}<div><div class="hz">${z}</div><p>${numPy(z)}</p></div>`;
}
let nq = 0;
function newNumQ() {
  const r = Math.random();
  nq = r < .4 ? 11 + Math.floor(Math.random() * 89) : r < .8 ? 100 + Math.floor(Math.random() * 9900) : 10000 + Math.floor(Math.random() * 90000);
  const z = zhNum(nq);
  $('#nq').innerHTML = `${playBtn(z)}<span class="hz">${z}</span>`;
  $('#nans').value = ''; $('#nfb').textContent = ''; $('#nfb').className = 'fb';
}
const INIT_ANGKA = () => {
  $('#num').addEventListener('input', drawNum); drawNum();
  $('#numq').innerHTML = [7, 15, 42, 108, 520, 2026, 10000, 88888].map(n => `<button class="chip" type="button" data-n="${n}">${n.toLocaleString('id-ID')}</button>`).join('');
  $('#numq').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; $('#num').value = b.dataset.n; drawNum(); say(zhNum(+b.dataset.n)); };
  $('#nform').addEventListener('submit', e => {
    e.preventDefault();
    const v = Number($('#nans').value), fb = $('#nfb');
    if ($('#nans').value === '') return;
    const ok = v === nq; fb.className = 'fb ' + (ok ? 'ok' : 'no');
    fb.textContent = ok ? `Benar! ${zhNum(nq)} = ${nq.toLocaleString('id-ID')}.` : `Belum tepat, coba lagi atau dengarkan suaranya.`;
    if (ok) setTimeout(newNumQ, 1600);
  });
  $('#nnext').onclick = newNumQ;
  newNumQ();
};

const INIT = { pinyin: INIT_PINYIN, kosakata: INIT_KOSAKATA, kartu: INIT_KARTU, kuis: INIT_KUIS, pelajaran: INIT_PELAJARAN, angka: INIT_ANGKA };

/* ---------- simpan keadaan saat halaman diperbarui ---------- */
function start(d = {}) {
  if (d.q) $('#q').value = d.q;
  if (d.num != null) $('#num').value = d.num;
  if (d.cat) cat = d.cat;
  if (d.lvl) lvl = d.lvl;
  if (d.quiz && typeof d.quiz.qs?.[0]?.w === 'object') quiz = d.quiz;
  route();
}
window.claude?.hot?.snapshot?.(() => ({ q: $('#q').value, num: $('#num').value, cat, lvl, quiz }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
