'use strict';
// ═════════════ Контрольные за полугодие (декабрь 2026): математика и русский ═════════════
// Уроки: js\topics\t11_kontrolnaya.js (остров kr, математика) и js\topics\t12_russkiy.js (остров kru, русский + тексты диктантов RU_DICTS).
// Здесь — всё вокруг них:
//  • карточка «Контрольные за полугодие» на главной и два баннера в «Учёбе»;
//    «Продолжить» ведёт в уроки обоих островов по очереди (где пройдено меньше), потом в контрольные (пока брат не выключит);
//  • шпаргалки #krsheet (математика) и #rusheet (русский);
//  • «Контрольная как в школе» #exam/kr — 15 заданий: диктант (8), задача (1), столбики (4), прямоугольник (2: P и S одного и того же);
//  • «Грамматическое задание» #exam/kru — 10 заданий: орфограммы, окончания, падеж и склонение, предложение;
//  • «Диктант на слух» #rudict — телефон диктует текст, Лиза пишет на листочке, потом сверяет с текстом и сама считает ошибки;
//  • голос 🔊 (голос iPhone) — вопросы математического диктанта и диктант по русскому;
//  • карточка в режиме брата: убрать с главной, когда контрольные пройдут; последние диктанты.
// Подключается после fun2.js и до app.js. Хуки: app.js (route, home, learn, topic, nextStep, drawTask, parentDash), fun2.js (exam).

const KR_ID = 'kr', RU_ID = 'kru';
const KR_SUBJ = [
  { id: KR_ID, e: '📝', name: 'Математика', prep: 'Готовимся к контрольной' },
  { id: RU_ID, e: '✍️', name: 'Русский язык', prep: 'Готовимся к диктанту' },
];
const krT = id => TOPICS.find(t => t.id === id);
const krTopic = () => krT(KR_ID);
const krDone = (id = KR_ID) => krT(id).lessons.filter(l => (S.lessons[l.id] || {}).runs).length;
const krLastExam = (id = KR_ID) => S.exams.find(e => e.topic === id);
const ruLastDict = () => (S.ruDict || [])[0];

// ─── Голос (голос iPhone): вопрос диктанта, диктант по русскому ───
const canSay = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
function sayText(text, o = {}) {
  if (!canSay()) { toast('На этом телефоне голос не работает'); return; }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ru-RU'; u.rate = o.rate || 0.85;
    const v = speechSynthesis.getVoices().find(x => /^ru/i.test(x.lang));
    if (v) u.voice = v;
    if (o.onend) u.onend = o.onend;
    if (!o.queue) speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (e) { toast('Голос не включился'); }
}
function sayStop() { try { if (canSay()) speechSynthesis.cancel(); } catch (e) { /* без голоса */ } }

// ─── Куда ведёт «Продолжить», пока идёт подготовка ───
function krNext() {
  if (S.krOff) return null;
  const open = KR_SUBJ.map(s => {
    const t = krT(s.id);
    return { s, t, L: t.lessons.find(l => !(S.lessons[l.id] || {}).runs), f: krDone(s.id) / t.lessons.length };
  }).filter(x => x.L);
  if (open.length) { // уроки по очереди: где пройдено меньше (при равенстве — математика)
    open.sort((a, b) => a.f - b.f);
    const { s, t, L } = open[0];
    return { go: '#lesson/' + L.id, e: s.e, title: s.prep, sub: `${s.name}: урок ${t.lessons.indexOf(L) + 1} из ${t.lessons.length}. ${L.title}` };
  }
  if (!krLastExam(KR_ID)) return { go: '#exam/' + KR_ID, e: '🏫', title: 'Контрольная как в школе', sub: 'Математика: все уроки пройдены — проверь себя!' };
  if (!ruLastDict()) return { go: '#rudict', e: '🎧', title: 'Диктант на слух', sub: 'Русский: телефон диктует, ты пишешь на листочке' };
  if (!krLastExam(RU_ID)) return { go: '#exam/' + RU_ID, e: '🏫', title: 'Грамматическое задание', sub: 'Русский: как после диктанта в школе' };
  return null;
}

// ─── Карточки на главной, в «Учёбе» и на экране острова ───
function krStatus(id) {
  const n = krDone(id), all = krT(id).lessons.length, g = (lbl, gr) => `${lbl}: ${gr ? `<b class="grade g${gr}">${gr}</b>` : 'впереди'}`;
  if (id === RU_ID) { const d = ruLastDict(); return `Уроки: ${n} из ${all} · ${g('диктант', d && d.grade)}`; }
  const ex = krLastExam(id);
  return `Уроки: ${n} из ${all} · ${g('пробная', ex && ex.grade)}`;
}
function krHomeCard() {
  if (S.krOff) return '';
  return `<div class="kr-card kr-home"><div class="kr-head">Контрольные за полугодие</div>
    ${KR_SUBJ.map(s => `<button class="kr-row" data-go="#topic/${s.id}"><span class="kr-e">${Art.img(s.id===KR_ID?'math':'russian')}</span><span class="kr-b"><b>${s.name}</b><small>${krStatus(s.id)}</small></span><span class="kr-go">›</span></button>`).join('')}</div>`;
}
function krLearnBanner() {
  return KR_SUBJ.map(s => `<button class="kr-card" data-go="#topic/${s.id}"><span class="kr-e">${Art.img(s.id===KR_ID?'math':'russian')}</span>
    <span class="kr-b"><b>${krT(s.id).title}</b><small>${s.id === KR_ID ? 'Теория → задания → контрольная как в школе' : 'Правила → задания → диктант на слух'}</small><small>${krStatus(s.id)}</small></span><span class="kr-go">›</span></button>`).join('');
}
function krMascot(t) {
  return t.id === RU_ID
    ? 'Готовимся к диктанту по русскому! Пройди 7 уроков: правила и задания. Потом напиши диктант на слух — телефон будет диктовать — и грамматическое задание как в школе.'
    : 'Готовимся к контрольной! Пройди 5 уроков: в каждом сначала теория, потом задания. Потом повтори шпаргалку и напиши контрольную как в школе.';
}
const krCard = (go, e, title, sub, grade, cls = '') => `<button class="lesson-card ${cls}" data-go="${go}"><div class="lc-num">${e}</div><div class="lc-body"><div class="lc-title">${title}</div>
  <div class="lc-sub">${sub}</div></div>${grade ? `<b class="grade g${grade}">${grade}</b>` : ''}</button>`;
function krTopicExtras(t) {
  if (t && t.id === RU_ID) {
    const d = ruLastDict(), ex = krLastExam(RU_ID);
    return `<h2 class="sec">Перед диктантом</h2><div class="lessons">
      ${krCard('#rusheet', '📖', 'Шпаргалка по русскому', 'Все правила на одном экране — повтори перед школой')}
      ${krCard('#rudict', '🎧', 'Диктант на слух', d ? `Последний: ${dateRu(d.t)} · «${d.title}»` : 'Телефон диктует, ты пишешь на листочке и проверяешь себя', d && d.grade, 'kr-exam')}
      ${krCard('#exam/' + RU_ID, '🏫', 'Грамматическое задание', ex ? `Последнее: ${dateRu(ex.t)}` : 'Как после диктанта в школе: 10 заданий', ex && ex.grade, 'kr-exam')}</div>`;
  }
  const ex = krLastExam(KR_ID), best = S.exams.filter(e => e.topic === KR_ID).reduce((m, e) => Math.max(m, e.grade), 0);
  return `<h2 class="sec">Перед контрольной</h2><div class="lessons">
    ${krCard('#krsheet', '📖', 'Шпаргалка', 'Все правила на одном экране — повтори перед школой')}
    ${krCard('#exam/' + KR_ID, '🏫', 'Контрольная как в школе', ex ? `Последняя: ${dateRu(ex.t)} · лучшая оценка: ${best}` : 'Диктант, задача, столбики, прямоугольник', ex && ex.grade, 'kr-exam')}</div>`;
}
// строки в списке пробных контрольных (fun2.js, экран #exam)
function krExamRows(last) {
  return [[KR_ID, '🏫', 'Математика как в школе', 'Диктант, задача, столбики, прямоугольник · 15 заданий'],
    [RU_ID, '✍️', 'Русский: грамматическое задание', 'Орфограммы, окончания, падежи, предложение · 10 заданий']]
    .map(([id, e, t, s]) => { const l = last(id); return krCard('#exam/' + id, e, t, s, l && l.grade, 'kr-exam'); }).join('');
}

// ─── Шпаргалка по математике ───
function krSheet() {
  const sec = (e, t, lid, body) => `<div class="card kr-sheet"><h3>${e} ${t}</h3>${body}<button class="link" data-go="#lesson/${lid}">📖 Открыть урок →</button></div>`;
  app.innerHTML = `<div class="screen">${header('📖 Шпаргалка', '#topic/' + KR_ID)}
    ${mascotHTML('Всё главное к контрольной на одном экране. Прочитай перед школой — и вперёд! 💪')}
    ${sec('📝', 'Задача', 'krz', `<div class="rule">1. Прочитай задачу 2 раза.<br>2. Что известно? Что нужно узнать?<br>3. Сделай краткую запись.<br>4. Реши по действиям: 1) … 2) … — с наименованием (кг, р., см).<br>5. Напиши «Ответ:».</div>`)}
    ${sec('➕', 'Сложение и вычитание столбиком', 'krsv', `<div class="rule">Разряд под разрядом, считаем справа налево.<br><b>Сложение:</b> получилось 10 и больше — 1 переносим.<br><b>Вычитание:</b> не хватает — занимаем 1 у соседа. Нули по пути становятся 9.<br><b>Проверка:</b> сложение — вычитанием, вычитание — сложением.</div>`)}
    ${sec('✖️', 'Умножение и деление столбиком', 'krud', `<div class="rule"><b>Умножение:</b> однозначное число — под единицами. Запомнила — прибавь к следующему (и к нулю тоже!). Нули на конце — умножь без них и припиши.<br><b>Деление:</b> первое неполное делимое → точки → делю, умножаю, вычитаю, сравниваю, сношу. Снесла, а число меньше делителя — в частном <b>0</b>.<br><b>Проверка:</b> деление — умножением, умножение — делением.</div>`)}
    ${sec('📐', 'Периметр и площадь', 'krps', `<div class="rule">P = (a + b) · 2 — в см<br>S = a · b — в см²<br>Квадрат: P = a · 4, S = a · a<br>Сторона: S : a или P : 2 − a</div>`)}
    ${sec('📢', 'Математический диктант', 'krmd', `<table class="cheat ops">
      <tr><td>сумма, увеличь на</td><td><b>+</b> сложение</td></tr>
      <tr><td>разность, уменьши на, на сколько больше (меньше)?</td><td><b>−</b> вычитание</td></tr>
      <tr><td>произведение, увеличь в … раз</td><td><b>·</b> умножение</td></tr>
      <tr><td>частное, уменьши в … раз, во сколько раз больше (меньше)?</td><td><b>:</b> деление</td></tr></table>
      <div class="rule">1 дм = 10 см, 1 м = 100 см<br>1 км = 1&nbsp;000 м, 1 кг = 1&nbsp;000 г<br>1 ч = 60 мин, 1 мин = 60 с</div>`)}
    <button class="btn big wide" data-go="#exam/${KR_ID}">🏫 Контрольная как в школе</button>
  </div>`;
}

// ─── Пробные контрольные «как в школе» ───
const KR_PARTS = { d: ['📢', 'Диктант'], z: ['📝', 'Задача'], c: ['✏️', 'Столбиком'], r: ['📐', 'Прямоугольник'] };
const RU_PARTS = { o: ['✏️', 'Орфограммы'], e: ['🔤', 'Окончания'], p: ['❓', 'Падеж и склонение'], s: ['🧩', 'Предложение'] };
// экран «что будет» перед контрольной; true — если это контрольная острова kr или kru
function krExamIntro(tid) {
  if (tid !== KR_ID && tid !== RU_ID) return false;
  const row = (a, b, cls = '') => `<div class="kr-part"><span>${a}</span><b class="${cls}">${b}</b></div>`;
  const ru = tid === RU_ID;
  app.innerHTML = `<div class="screen">${header(ru ? '🏫 Грамматическое задание' : '🏫 Как в школе', '#topic/' + tid)}
    ${mascotHTML(ru ? 'Это задания, какие дают после диктанта. Подумай над каждым — подсказок не будет, а попытка одна ✏️' : 'Это пробная контрольная. Возьми листочек и ручку: примеры и задачу решай на листочке, а сюда пиши только ответ ✏️')}
    <div class="card left"><h3>Что будет</h3>
      ${ru ? row('✏️ Орфограммы: корень, Ъ и Ь, Ь после шипящих', 4) + row('🔤 Окончания: е или и', 2) + row('❓ Падеж и склонение', 2) + row('🧩 Предложение: основа, запятые', 2)
    : row('📢 Математический диктант', '8 вопросов') + row('📝 Задача', 1) + row('✏️ Примеры столбиком', 4) + row('📐 Периметр и площадь', 2)}
      <p class="muted">Без подсказок, одна попытка.${ru ? '' : ' В диктанте можно нажать 🔊 — вопрос прочитают вслух.'}</p></div>
    <div class="card left"><h3>Оценка</h3>
      ${row('0–1 ошибка', 5, 'grade g5')}${row('2–3 ошибки', 4, 'grade g4')}${row(ru ? '4–5 ошибок' : '4–6 ошибок', 3, 'grade g3')}</div>
    <button class="btn big wide" data-act="kr-start">Начать ✨</button>
    <button class="link center" data-go="${ru ? '#rusheet' : '#krsheet'}">📖 Сначала посмотреть шпаргалку</button></div>`;
  app.onclick = e => { if (e.target.closest('[data-act="kr-start"]')) examStart(tid); };
  return true;
}
function krGi(lid, lv, name) {
  const i = LESSON_BY_ID[lid].gens[lv].findIndex(g => g.name === name);
  return i < 0 ? 0 : i;
}
const krIt = (parts, part, lessonId, level, name, args) => ({ lessonId, level, gi: krGi(lessonId, level, name), part, tag: parts[part], args });
function krExamItems(tid) {
  if (tid === RU_ID) {
    const it = (...a) => krIt(RU_PARTS, ...a);
    return [
      it('o', 'ruk', 1, 'Безударная гласная'), it('o', 'ruk', ...U.pick([[1, 'Парная согласная на конце'], [2, 'Парная согласная в середине']])),
      it('o', 'rup', 1, 'Ъ или Ь'), it('o', 'rush', 1, 'Нужен ли Ь (существительные)'),
      it('e', 'ruo', 1, U.pick(['Е или И: 1-е склонение', 'Е или И: 3-е склонение'])), it('e', 'ruo', 2, 'Е или И: все склонения'),
      it('p', 'rupd', 2, 'Падеж в словосочетании'), it('p', 'rus', 2, 'Склонение в другой форме'),
      it('s', 'rupr', 1, U.pick(['Найди подлежащее', 'Найди сказуемое'])), it('s', 'rupr', 2, 'Нужна ли запятая'),
    ];
  }
  const it = (...a) => krIt(KR_PARTS, ...a);
  // 1. Диктант: 8 вопросов из 9 видов урока, от простых к сложным
  const kinds = [];
  [1, 2, 3].forEach(lv => LESSON_BY_ID.krmd.gens[lv].forEach(g => kinds.push([lv, g.name])));
  const skip = U.rnd(2, kinds.length - 1);
  const items = kinds.filter((_, i) => i !== skip).map(([lv, name]) => it('d', 'krmd', lv, name));
  // 2. Задача (только с ответом-числом — решение она пишет на листочке)
  const z = U.pick([[2, 'Две покупки'], [2, 'Сдача'], [2, 'В … раз больше: сколько всего'], [2, 'Сначала найди одну'],
    [3, 'Задача в три действия'], [3, 'Задача с большими числами'], [3, 'На сколько больше (в два действия)']]);
  items.push(it('z', 'krz', z[0], z[1]));
  // 3. Столбики: сложение, вычитание, умножение, деление
  items.push(it('c', 'krsv', 2, 'Сложение многозначных'), it('c', 'krsv', 2, U.pick(['Вычитание многозначных', 'Вычитание через нули'])),
    it('c', 'krud', 2, 'Нуль внутри (умножение)'), it('c', 'krud', 2, U.pick(['Деление многозначного', 'Нуль в частном'])));
  // 4. Прямоугольник: периметр и площадь одного и того же
  if (Math.random() < 0.6) {
    const a = U.rnd(6, 15), d = U.rnd(1, a - 2), n = 'Ширина «на … меньше»';
    items.push(it('r', 'krps', 2, n, { a, d, ask: 'P' }), it('r', 'krps', 2, n, { a, d, ask: 'S' }));
  } else {
    const b = U.rnd(2, 9), k = U.rnd(2, 4), n = 'Ширина «в … раз меньше»';
    items.push(it('r', 'krps', 2, n, { b, k, ask: 'P' }), it('r', 'krps', 2, n, { b, k, ask: 'S' }));
  }
  return items;
}
// математика как в школе: оценка по числу ошибок (15 заданий). Русский — обычная шкала на 10 заданий (fun2.js)
function krGrade(ok, total) {
  const miss = total - ok;
  return miss <= 1 ? 5 : miss <= 3 ? 4 : miss <= 6 ? 3 : 2;
}
function krPartsHTML(results, items) {
  const by = {}, order = [];
  results.forEach((r, i) => {
    const it = items[i] || {};
    if (!it.part) return;
    if (!by[it.part]) { by[it.part] = { tag: it.tag, ok: 0, n: 0 }; order.push(it.part); }
    by[it.part].n++;
    if (r.ok) by[it.part].ok++;
  });
  if (!order.length) return '';
  return `<div class="card left"><h3>По частям</h3>${order.map(p => { const b = by[p]; return `<div class="kr-part"><span>${b.tag[0]} ${b.tag[1]}</span>
    <b class="${b.ok === b.n ? 'good' : 'bad'}">${b.ok} из ${b.n}</b></div>`; }).join('')}</div>`;
}

// ═════════════ Диктант на слух (русский) ═════════════
// Как в школе: весь текст → по предложениям (можно повторить, можно «по частям») → весь текст для проверки →
// текст с подсвеченными трудными местами → Лиза сама считает ошибки → оценка (5: 0 ошибок, 4: 1–2, 3: 3–5, 2: больше).
const rdPlain = t => t.replace(/[{}]/g, '');
const rdHTML = t => U.esc(t).replace(/\{([^}]*)\}/g, '<b class="rd-hl">$1</b>');
const rdSents = t => (rdPlain(t).match(/[^.!?]+[.!?]+/g) || [rdPlain(t)]).map(x => x.trim());
const rdGrade = err => (err === 0 ? 5 : err <= 2 ? 4 : err <= 5 ? 3 : 2);
const RD_RATE = 0.72;
// предложение по частям: по 3–4 слова, между частями пауза (как читает учительница)
function rdChunks(s) {
  const out = [];
  s.split(', ').map((p, i, arr) => (i < arr.length - 1 ? p + ',' : p)).forEach(part => { // без «(?<=…)»: старые iPhone его не понимают
    const w = part.split(' ');
    for (let i = 0; i < w.length; i += 4) out.push(w.slice(i, i + (w.length - i === 5 ? 5 : 4)).join(' '));
  });
  return out.filter(Boolean);
}
function rdSayChunks(s) {
  sayStop();
  const ch = rdChunks(s);
  let i = 0;
  const next = () => { if (i < ch.length) sayText(ch[i++], { rate: 0.68, onend: () => later(next, 1800) }); };
  next();
}
function ruDict(id) {
  const d = RU_DICTS.find(x => x.id === id);
  if (!d) return ruDictList();
  const sents = rdSents(d.text), st = { step: 'intro', i: 0, err: null };
  const voiceOk = canSay();
  const draw = () => {
    let body = '';
    if (st.step === 'intro') {
      body = `${mascotHTML('Возьми листочек и ручку. Напиши сверху: «Диктант» и название. Сначала просто послушай весь текст — ничего не пиши.')}
        <div class="card center"><div class="rd-title">«${d.title}»</div><p class="muted">${sents.length} ${U.plural(sents.length, 'предложение', 'предложения', 'предложений')}</p>
        ${voiceOk ? '<button class="say-btn" data-act="rd-all">🔊 Послушать весь текст</button>' : '<p class="note">Голос на этом телефоне не работает: попроси кого-нибудь прочитать текст (он откроется в конце).</p>'}</div>
        <button class="btn big wide" data-act="rd-start">Начать писать ✍️</button>`;
    } else if (st.step === 'write') {
      const last = st.i === sents.length - 1;
      body = `<div class="card center"><p class="muted">Предложение</p><div class="rd-big">${st.i + 1} <small>из ${sents.length}</small></div>
          ${voiceOk ? `<button class="say-btn" data-act="rd-again">🔊 Ещё раз</button><button class="say-btn" data-act="rd-slow">🐢 Медленно, по частям</button>` : ''}
          <p class="muted">Слушай предложение до конца, потом пиши. Не забудь большую букву в начале и точку в конце!</p></div>
        <div class="nav-row">${st.i > 0 ? '<button class="btn ghost" data-act="rd-prev">← Назад</button>' : ''}
          <button class="btn big" data-act="rd-next">${last ? 'Написала ✓' : 'Дальше →'}</button></div>`;
    } else if (st.step === 'check') {
      body = `${mascotHTML('Молодец! Теперь послушай весь текст ещё раз и проверь, что ничего не пропустила.')}
        ${voiceOk ? '<div class="card center"><button class="say-btn" data-act="rd-all">🔊 Прочитать весь текст</button></div>' : ''}
        <button class="btn big wide" data-act="rd-reveal">Проверить себя 👀</button>`;
    } else if (st.step === 'reveal') {
      body = `<div class="card left"><h3>«${d.title}»</h3><div class="rd-text">${rdHTML(d.text)}</div></div>
        <div class="card left"><h3>Трудные места</h3>${d.notes.map(([w, n]) => `<div class="mist"><b>${w}</b> — ${n}</div>`).join('')}</div>
        <div class="card"><h3>Сколько ошибок ты нашла?</h3><p class="muted">Сравни свою запись с текстом слово за словом. Ошибка — неверная или пропущенная буква, пропущенная запятая или точка, маленькая буква в начале предложения.</p>
          <div class="rd-errs">${[0, 1, 2, 3, 4, 5, 6].map(n => `<button class="choice" data-act="rd-err" data-n="${n}">${n === 6 ? '6+' : n}</button>`).join('')}</div></div>`;
    } else {
      const g = rdGrade(st.err);
      body = `<div class="grade-big g${g}">${g}</div>
        ${mascotHTML(g === 5 ? 'Без ошибок! Ты настоящая отличница 🏆' : g === 4 ? 'Хорошо! Посмотри трудные места ещё раз — и будет пятёрка.' : 'Ничего страшного! Повтори правила в уроках и напиши этот диктант ещё раз.', g >= 4 ? 'happy' : 'calm')}
        ${st.bonus ? '<p class="center">+3 ⭐ за диктант</p>' : ''}
        <div class="nav-col"><button class="btn big wide" data-go="#rudict">✍️ Другой диктант</button>
          <button class="btn ghost wide" data-act="rd-show">👀 Ещё раз посмотреть текст</button>
          <button class="btn ghost wide" data-go="#topic/${RU_ID}">К урокам по русскому</button></div>`;
    }
    app.innerHTML = `<div class="screen">${header('🎧 Диктант', '#rudict')}${body}</div>`;
    window.scrollTo(0, 0);
  };
  const say = () => sayText(sents[st.i], { rate: RD_RATE });
  app.onclick = e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'rd-all') { stopTimers(); sayText(`Диктант. ${d.title}. ${sents.join(' ')}`, { rate: 0.85 }); }
    if (a === 'rd-start') { stopTimers(); st.step = 'write'; st.i = 0; draw(); if (voiceOk) sayText(`${d.title}. ${sents[0]}`, { rate: RD_RATE }); }
    if (a === 'rd-again') { stopTimers(); say(); }
    if (a === 'rd-slow') { stopTimers(); rdSayChunks(sents[st.i]); }
    if (a === 'rd-prev') { stopTimers(); st.i--; draw(); if (voiceOk) say(); }
    if (a === 'rd-next') {
      stopTimers(); sayStop();
      if (st.i < sents.length - 1) { st.i++; draw(); if (voiceOk) say(); } else { st.step = 'check'; draw(); }
    }
    if (a === 'rd-reveal') { stopTimers(); sayStop(); st.step = 'reveal'; draw(); }
    if (a === 'rd-show') { st.step = 'reveal'; draw(); app.querySelector('.rd-errs').closest('.card').remove(); }
    if (a === 'rd-err') {
      st.err = Number(b.dataset.n);
      const g = rdGrade(st.err), log = S.ruDict || (S.ruDict = []);
      st.bonus = !log.some(x => x.id === d.id && new Date(x.t).toDateString() === new Date().toDateString()); // +3 ⭐ раз в день за каждый текст
      if (st.bonus) S.stars += 3;
      log.unshift({ t: Date.now(), id: d.id, title: d.title, err: st.err, grade: g });
      S.ruDict = log.slice(0, 30);
      const dd = day(); dd.tasks++; if (g >= 4) dd.ok++;
      const aw = g === 5 && addAward('rudict5', 'за пятёрку в диктанте по русскому', '✍️');
      save();
      st.step = 'done'; draw();
      if (g >= 4) confetti();
      if (aw) later(() => celebrate('✍️', 'Новая грамота!', 'За пятёрку в диктанте по русскому. Посмотри её в разделе «Грамоты» 📜'), 1300);
    }
  };
  draw();
}
function ruDictList() {
  app.innerHTML = `<div class="screen">${header('🎧 Диктант на слух', '#topic/' + RU_ID)}
    ${mascotHTML('Как в школе: телефон диктует, ты пишешь на листочке. Потом сверишь с текстом и посчитаешь ошибки сама ✍️')}
    <div class="lessons">${RU_DICTS.map((d, i) => {
      const r = (S.ruDict || []).find(x => x.id === d.id);
      return krCard('#rudict/' + d.id, '📄', `Диктант ${i + 1}. ${d.title}`, r ? `Писала ${dateRu(r.t)} · ошибок: ${r.err === 6 ? '6+' : r.err}` : 'Ещё не писала', r && r.grade);
    }).join('')}</div>
    ${canSay() ? '' : '<p class="note">На этом телефоне голос не работает — попроси кого-нибудь прочитать текст вслух.</p>'}</div>`;
}

// ─── Шпаргалка по русскому ───
function ruSheet() {
  const sec = (e, t, lid, body) => `<div class="card kr-sheet"><h3>${e} ${t}</h3>${body}<button class="link" data-go="#lesson/${lid}">📖 Открыть урок →</button></div>`;
  app.innerHTML = `<div class="screen">${header('📖 Шпаргалка по русскому', '#topic/' + RU_ID)}
    ${mascotHTML('Все правила к диктанту на одном экране. Повтори перед школой! 💪')}
    ${sec('🌱', 'Корень', 'ruk', `<div class="rule"><b>Безударная гласная:</b> поставь под ударение — вода (во́ды), лесной (ле́с).<br><b>Парная согласная:</b> поставь гласную после — дуб (дубы), лодка (лодочка).<br><b>Непроизносимая:</b> солнце (солнышко), честный (честь), но вкусный, чудесный.<br><b>Словарные слова</b> — запоминаем.</div>`)}
    ${sec('🧩', 'Приставки, Ъ и Ь', 'rup', `<div class="rule">Приставка — слитно (побежал), предлог — раздельно (по дороге).<br><b>Ъ</b> — после приставки на согласную перед е, ё, ю, я: подъезд, съел.<br><b>Ь</b> — внутри слова перед е, ё, ю, я, и: вьюга, листья, ручьи.</div>`)}
    ${sec('🤫', 'Ь после шипящих', 'rush', `<div class="rule">Моя ноч<b>ь</b>, мыш<b>ь</b>, рож<b>ь</b> — пишем ь.<br>Мой ключ, мяч, нож — без ь.<br>Много туч, задач — без ь.<br>Ты пишеш<b>ь</b>, рисуеш<b>ь</b> — с ь.</div>`)}
    ${sec('🗂️', 'Склонения', 'rus', `<table class="cheat"><tr><td><b>1&#8209;е</b></td><td>ж. и м. р. на -а, -я: зима, земля, юноша</td></tr>
      <tr><td><b>2&#8209;е</b></td><td>м. р. без окончания и ср. р. на -о, -е: дом, конь, окно, поле</td></tr>
      <tr><td><b>3&#8209;е</b></td><td>ж. р. на -ь: ночь, степь, тетрадь</td></tr></table>`)}
    ${sec('❓', 'Падежи', 'rupd', `<table class="cheat">${R_CASE.map((c, i) => `<tr><td><b>${c}</b></td><td>${R_CASE_Q[i]}</td><td><i>${R_CASE_W[i]}</i></td></tr>`).join('')}</table>`)}
    ${sec('🔤', 'Окончания: е или и', 'ruo', `<table class="cheat"><tr><td></td><td>Р. п.</td><td>Д. п.</td><td>П. п.</td></tr>
      <tr><td>1&#8209;е</td><td>и (ы)</td><td>е</td><td>е</td></tr><tr><td>2&#8209;е</td><td>а (я)</td><td>у (ю)</td><td>е</td></tr><tr><td>3&#8209;е</td><td>и</td><td>и</td><td>и</td></tr></table>
      <div class="rule">Слова-помощники: <b>земля</b> (1-е), <b>конь</b> (2-е), <b>степь</b> (3-е). к берёз_ → к земле → к берёзе.</div>`)}
    ${sec('✏️', 'Предложение', 'rupr', `<div class="rule">Основа: подлежащее (кто? что?) + сказуемое (что делает?).<br>Однородные: ели<b>,</b> сосны и берёзы.<br>Перед <b>а</b>, <b>но</b> — запятая; перед одиночным <b>и</b> — нет.<br>Две основы — сложное предложение, между частями запятая.</div>`)}
    <button class="btn big wide" data-go="#rudict">🎧 Диктант на слух</button>
  </div>`;
}
const KR_SCREENS = { krsheet: krSheet, rusheet: ruSheet, rudict: id => (id ? ruDict(id) : ruDictList()) };

// ─── Режим брата ───
function krAdmin() {
  const log = (S.ruDict || []).slice(0, 6);
  return `<div class="card"><h3>📅 Контрольные за полугодие</h3>
    <p class="muted">Два острова: «Контрольная за полугодие» (математика: задача, столбики, периметр и площадь, математический диктант, контрольная как в школе)
    и «Русский: диктант за полугодие» (правила 4 класса, диктант на слух, грамматическое задание).
    ${S.krOff ? 'Сейчас карточка на главной скрыта (острова остаются в «Учёбе»).' : 'Сейчас карточка показывается на главной, а «Продолжить» сначала ведёт в эти уроки.'}</p>
    ${log.length ? `<table class="tbl"><tr><th>Дата</th><th>Диктант</th><th>Ошибок</th><th>Оценка</th></tr>${log.map(x => `<tr><td>${dateRu(x.t)}</td><td>${x.title}</td><td>${x.err === 6 ? '6+' : x.err}</td><td><b class="grade g${x.grade}">${x.grade}</b></td></tr>`).join('')}</table>
      <p class="muted">Ошибки в диктанте Лиза считает сама, сверяя листочек с текстом. Можно проверить листочек вместе с ней.</p>` : '<p class="muted">Диктантов на слух пока не было.</p>'}
    <button class="btn ghost wide" data-act="kr-toggle">${S.krOff ? 'Показать на главной' : 'Убрать с главной (контрольные прошли)'}</button></div>`;
}
function krAction(a) {
  if (a !== 'kr-toggle') return false;
  S.krOff = !S.krOff; save();
  toast(S.krOff ? 'Убрано с главной' : 'Снова на главной');
  return true;
}
