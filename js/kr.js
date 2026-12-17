'use strict';
// ═════════════ Остров «Контрольная за полугодие» (декабрь 2026) ═════════════
// Уроки острова — в js\topics\t11_kontrolnaya.js (LESSONS_KR). Здесь — всё вокруг них:
//  • карточка на главной и баннер в «Учёбе», «Продолжить» сначала ведёт в эти уроки (пока брат не выключит);
//  • шпаргалка #krsheet — все правила на одном экране;
//  • «Контрольная как в школе» #exam/kr — 15 заданий: диктант (8), задача (1), столбики (4), прямоугольник (2: P и S одного и того же);
//  • голос 🔊 для заданий диктанта (поле say у задания, голос iPhone);
//  • карточка в режиме брата: убрать остров с главной, когда контрольная пройдёт.
// Подключается после fun2.js и до app.js. Хуки: app.js (route, home, learn, topic, nextStep, drawTask, parentDash), fun2.js (exam).

const KR_ID = 'kr';
const krTopic = () => TOPICS.find(t => t.id === KR_ID);
const krDone = () => krTopic().lessons.filter(l => (S.lessons[l.id] || {}).runs).length;
const krLastExam = () => S.exams.find(e => e.topic === KR_ID);

// ─── Голос: учительница читает вопрос диктанта ───
const canSay = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
function sayText(text) {
  if (!canSay()) { toast('На этом телефоне голос не работает'); return; }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ru-RU'; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(x => /^ru/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (e) { toast('Голос не включился'); }
}
function sayStop() { try { if (canSay()) speechSynthesis.cancel(); } catch (e) { /* без голоса */ } }

// ─── Куда ведёт «Продолжить», пока идёт подготовка ───
function krNext() {
  if (S.krOff) return null;
  const t = krTopic(), L = t.lessons.find(l => !(S.lessons[l.id] || {}).runs);
  if (L) return { go: '#lesson/' + L.id, e: '📝', title: 'Готовимся к контрольной', sub: `Урок ${t.lessons.indexOf(L) + 1} из ${t.lessons.length}. ${L.title}` };
  if (!krLastExam()) return { go: '#exam/' + KR_ID, e: '🏫', title: 'Контрольная как в школе', sub: 'Все уроки пройдены — проверь себя!' };
  return null;
}

// ─── Карточки на главной, в «Учёбе» и на экране острова ───
function krStatus() {
  const n = krDone(), all = krTopic().lessons.length, ex = krLastExam();
  return `Уроки: ${n} из ${all} · ${ex ? `пробная: <b class="grade g${ex.grade}">${ex.grade}</b>` : 'пробная впереди'}`;
}
function krHomeCard() {
  if (S.krOff) return '';
  return `<button class="kr-card" data-go="#topic/${KR_ID}"><span class="kr-e">📝</span>
    <span class="kr-b"><b>Контрольная за полугодие</b><small>${krStatus()}</small></span><span class="kr-go">›</span></button>`;
}
function krLearnBanner() {
  return `<button class="kr-card" data-go="#topic/${KR_ID}"><span class="kr-e">📝</span>
    <span class="kr-b"><b>Контрольная за полугодие</b><small>Теория → задания → контрольная как в школе</small><small>${krStatus()}</small></span><span class="kr-go">›</span></button>`;
}
const KR_MASCOT = 'Готовимся к контрольной! Пройди 5 уроков: в каждом сначала теория, потом задания. Потом повтори шпаргалку и напиши контрольную как в школе.';
function krTopicExtras() {
  const ex = krLastExam(), best = S.exams.filter(e => e.topic === KR_ID).reduce((m, e) => Math.max(m, e.grade), 0);
  return `<h2 class="sec">Перед контрольной</h2>
    <div class="lessons">
      <button class="lesson-card" data-go="#krsheet"><div class="lc-num">📖</div><div class="lc-body"><div class="lc-title">Шпаргалка</div>
        <div class="lc-sub">Все правила на одном экране — повтори перед школой</div></div></button>
      <button class="lesson-card kr-exam" data-go="#exam/${KR_ID}"><div class="lc-num">🏫</div><div class="lc-body"><div class="lc-title">Контрольная как в школе</div>
        <div class="lc-sub">${ex ? `Последняя: ${dateRu(ex.t)} · лучшая оценка: ${best}` : 'Диктант, задача, столбики, прямоугольник'}</div></div>${ex ? `<b class="grade g${ex.grade}">${ex.grade}</b>` : ''}</button>
    </div>`;
}

// ─── Шпаргалка ───
function krSheet() {
  const sec = (e, t, lid, body) => `<div class="card kr-sheet"><h3>${e} ${t}</h3>${body}<button class="link" data-go="#lesson/${lid}">📖 Открыть урок →</button></div>`;
  app.innerHTML = `<div class="screen">${header('📖 Шпаргалка', '#topic/' + KR_ID)}
    ${mascotHTML('Всё главное к контрольной на одном экране. Прочитай перед школой — и вперёд! 💪')}
    ${sec('📝', 'Задача', 'krz', `<div class="rule">1. Прочитай задачу 2 раза.<br>2. Что известно? Что нужно узнать?<br>3. Сделай краткую запись.<br>4. Реши по действиям: 1) … 2) … — с наименованием (кг, р., см).<br>5. Напиши «Ответ:».</div>`)}
    ${sec('➕', 'Сложение и вычитание столбиком', 'krsv', `<div class="rule">Разряд под разрядом, считаем справа налево.<br><b>Сложение:</b> получилось 10 и больше — 1 переносим.<br><b>Вычитание:</b> не хватает — занимаем 1 у соседа. Нули по пути становятся 9.<br><b>Проверка:</b> сложение — вычитанием, вычитание — сложением.</div>`)}
    ${sec('✖️', 'Умножение и деление столбиком', 'krud', `<div class="rule"><b>Умножение:</b> однозначное число — под единицами. Запомнила — прибавь к следующему (и к нулю тоже!). Нули на конце — умножь без них и припиши.<br><b>Деление:</b> первое неполное делимое → точки → делю, умножаю, вычитаю, сравниваю, сношу. Снесла, а число меньше делителя — в частном <b>0</b>.<br><b>Проверка:</b> деление — умножением, умножение — делением.</div>`)}
    ${sec('📐', 'Периметр и площадь', 'krps', `<div class="rule">P = (a + b) · 2 — в см<br>S = a · b — в см²<br>Квадрат: P = a · 4, S = a · a<br>Сторона: S : a или P : 2 − a</div>`)}
    ${sec('📢', 'Математический диктант', 'krmd', `<table class="cheat">
      <tr><td>сумма, увеличь на</td><td><b>+</b> сложение</td></tr>
      <tr><td>разность, уменьши на, на сколько больше (меньше)?</td><td><b>−</b> вычитание</td></tr>
      <tr><td>произведение, увеличь в … раз</td><td><b>·</b> умножение</td></tr>
      <tr><td>частное, уменьши в … раз, во сколько раз больше (меньше)?</td><td><b>:</b> деление</td></tr></table>
      <div class="rule">1 дм = 10 см, 1 м = 100 см<br>1 км = 1&nbsp;000 м, 1 кг = 1&nbsp;000 г<br>1 ч = 60 мин, 1 мин = 60 с</div>`)}
    <button class="btn big wide" data-go="#exam/${KR_ID}">🏫 Контрольная как в школе</button>
  </div>`;
}
const KR_SCREENS = { krsheet: krSheet };

// ─── «Контрольная как в школе» ───
const KR_PARTS = { d: ['📢', 'Диктант'], z: ['📝', 'Задача'], c: ['✏️', 'Столбиком'], r: ['📐', 'Прямоугольник'] };
function krExamIntro() {
  app.innerHTML = `<div class="screen">${header('🏫 Как в школе', '#topic/' + KR_ID)}
    ${mascotHTML('Это пробная контрольная. Возьми листочек и ручку: примеры и задачу решай на листочке, а сюда пиши только ответ ✏️')}
    <div class="card left"><h3>Что будет</h3>
      <div class="kr-part"><span>📢 Математический диктант</span><b>8 вопросов</b></div>
      <div class="kr-part"><span>📝 Задача</span><b>1</b></div>
      <div class="kr-part"><span>✏️ Примеры столбиком</span><b>4</b></div>
      <div class="kr-part"><span>📐 Периметр и площадь</span><b>2</b></div>
      <p class="muted">Без подсказок, одна попытка. В диктанте можно нажать 🔊 — вопрос прочитают вслух.</p></div>
    <div class="card left"><h3>Оценка</h3>
      <div class="kr-part"><span>0–1 ошибка</span><b class="grade g5">5</b></div>
      <div class="kr-part"><span>2–3 ошибки</span><b class="grade g4">4</b></div>
      <div class="kr-part"><span>4–6 ошибок</span><b class="grade g3">3</b></div></div>
    <button class="btn big wide" data-act="kr-start">Начать ✨</button>
    <button class="link center" data-go="#krsheet">📖 Сначала посмотреть шпаргалку</button></div>`;
  app.onclick = e => { if (e.target.closest('[data-act="kr-start"]')) examStart(KR_ID); };
}
function krGi(lid, lv, name) {
  const i = LESSON_BY_ID[lid].gens[lv].findIndex(g => g.name === name);
  return i < 0 ? 0 : i;
}
function krExamItems() {
  const it = (part, lessonId, level, name, args) => ({ lessonId, level, gi: krGi(lessonId, level, name), part, tag: KR_PARTS[part], args });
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
// как в школе: оценка по числу ошибок
function krGrade(ok, total) {
  const miss = total - ok;
  return miss <= 1 ? 5 : miss <= 3 ? 4 : miss <= 6 ? 3 : 2;
}
function krPartsHTML(results, items) {
  const by = {};
  results.forEach((r, i) => {
    const p = (items[i] || {}).part;
    if (!p) return;
    by[p] = by[p] || [0, 0];
    by[p][1]++;
    if (r.ok) by[p][0]++;
  });
  return `<div class="card left"><h3>По частям</h3>${Object.keys(KR_PARTS).filter(p => by[p]).map(p => `<div class="kr-part"><span>${KR_PARTS[p][0]} ${KR_PARTS[p][1]}</span>
    <b class="${by[p][0] === by[p][1] ? 'good' : 'bad'}">${by[p][0]} из ${by[p][1]}</b></div>`).join('')}</div>`;
}

// ─── Режим брата ───
function krAdmin() {
  return `<div class="card"><h3>📝 Контрольная за полугодие</h3>
    <p class="muted">Остров с теорией и заданиями к контрольной: задача, столбики, периметр и площадь, математический диктант, и «Контрольная как в школе».
    ${S.krOff ? 'Сейчас карточка на главной скрыта (остров остаётся в «Учёбе»).' : 'Сейчас карточка показывается на главной, а «Продолжить» сначала ведёт в эти уроки.'}</p>
    <button class="btn ghost wide" data-act="kr-toggle">${S.krOff ? 'Показать на главной' : 'Убрать с главной (контрольная прошла)'}</button></div>`;
}
function krAction(a) {
  if (a !== 'kr-toggle') return false;
  S.krOff = !S.krOff; save();
  toast(S.krOff ? 'Убрано с главной' : 'Снова на главной');
  return true;
}
