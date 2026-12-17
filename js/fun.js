'use strict';
// Развлечения: комната Пинки (магазин), приз от брата, сундучок дня, игра «Шарики», анимации.
// Подключается раньше app.js; использует S, app, save, header, toast, confetti, beep и др. из app.js во время вызова.

const SHOP = [
  // Новая коллекция. Платья сочетаются со всеми прежними украшениями.
  { id: 'wreath', kind: 'wear', slot: 'head', e: '🌸', name: 'Венок сакуры', price: 45 },
  { id: 'tutu', kind: 'wear', slot: 'dress', e: '🩰', name: 'Платье феи', price: 50 },
  { id: 'hearts', kind: 'wear', slot: 'face', e: '💕', name: 'Очки-сердечки', price: 30 },
  { id: 'beret', kind: 'wear', slot: 'head', e: '🌺', name: 'Берет', price: 25 },
  { id: 'ice', kind: 'wear', slot: 'hand', e: '🍦', name: 'Мороженое', price: 15 },
  { id: 'berry', kind: 'wear', slot: 'dress', e: '🍓', name: 'Клубничка', price: 35 },
  { id: 'pendant', kind: 'wear', slot: 'neck', e: '🌙', name: 'Лунный кулон', price: 40 },
  { id: 'bouquet', kind: 'wear', slot: 'hand', e: '💐', name: 'Букет', price: 30 },
  { id: 'sailor', kind: 'wear', slot: 'dress', e: '⚓', name: 'Матроска', price: 25 },
  { id: 'dungarees', kind: 'wear', slot: 'dress', e: '👖', name: 'Комбинезон', price: 40 },
  // наряды: слоты head | face | neck | hand | dress
  { id: 'bow', kind: 'wear', slot: 'head', e: '🎀', name: 'Бантик', price: 15 },
  { id: 'flower', kind: 'wear', slot: 'head', e: '🌸', name: 'Цветочек', price: 20 },
  { id: 'phones', kind: 'wear', slot: 'head', e: '🎧', name: 'Наушники', price: 35 },
  { id: 'hat', kind: 'wear', slot: 'head', e: '🎩', name: 'Шляпа', price: 40 },
  { id: 'crown', kind: 'wear', slot: 'head', e: '👑', name: 'Корона', price: 80 },
  { id: 'glasses', kind: 'wear', slot: 'face', e: '👓', name: 'Очки отличницы', price: 25 },
  { id: 'sun', kind: 'wear', slot: 'face', e: '🕶️', name: 'Тёмные очки', price: 35 },
  { id: 'scarf', kind: 'wear', slot: 'neck', e: '🧣', name: 'Шарфик', price: 20 },
  { id: 'beads', kind: 'wear', slot: 'neck', e: '📿', name: 'Бусы', price: 30 },
  { id: 'gem', kind: 'wear', slot: 'neck', e: '💎', name: 'Кулон', price: 60 },
  { id: 'lolly', kind: 'wear', slot: 'hand', e: '🍭', name: 'Леденец', price: 10 },
  { id: 'balloon', kind: 'wear', slot: 'hand', e: '🎈', name: 'Шарик', price: 15 },
  { id: 'book', kind: 'wear', slot: 'hand', e: '📘', name: 'Учебник', price: 20 },
  { id: 'wand', kind: 'wear', slot: 'hand', e: '🪄', name: 'Волшебная палочка', price: 50 },
  // мебель: слоты ceil | wallL | wallR | floorL | floorR | rug
  { id: 'sakura', kind: 'room', slot: 'floorR', e: '🌸', name: 'Сакура', price: 60 },
  { id: 'chair', kind: 'room', slot: 'floorL', e: '🛋️', name: 'Кресло', price: 45 },
  { id: 'mobile', kind: 'room', slot: 'ceil', e: '🌙', name: 'Лунный свет', price: 40 },
  { id: 'bloomrug', kind: 'room', slot: 'rug', e: '🌺', name: 'Ковёр в цветах', price: 30 },
  { id: 'photos', kind: 'room', slot: 'wallL', e: '📸', name: 'Фотографии', price: 20 },
  { id: 'butterfly', kind: 'room', slot: 'wallR', e: '🦋', name: 'Бабочка', price: 20 },
  { id: 'shelf', kind: 'room', slot: 'floorL', e: '📚', name: 'Книжный шкаф', price: 50 },
  { id: 'fish', kind: 'room', slot: 'floorR', e: '🐠', name: 'Аквариум', price: 40 },
  { id: 'bunny', kind: 'room', slot: 'floorR', e: '🐰', name: 'Зайчик', price: 30 },
  { id: 'lantern', kind: 'room', slot: 'ceil', e: '🏮', name: 'Фонарик', price: 30 },
  { id: 'moon', kind: 'room', slot: 'wallL', e: '🌙', name: 'Полумесяц', price: 30 },
  { id: 'lagoon', kind: 'room', slot: 'rug', e: '🫧', name: 'Ковёр «Лагуна»', price: 25 },
  { id: 'lamp', kind: 'room', slot: 'ceil', e: '💡', name: 'Лампа', price: 15 },
  { id: 'disco', kind: 'room', slot: 'ceil', e: '🪩', name: 'Диско-шар', price: 60 },
  { id: 'pic', kind: 'room', slot: 'wallL', e: '🖼️', name: 'Картина', price: 25 },
  { id: 'clock', kind: 'room', slot: 'wallL', e: '🕰️', name: 'Часы', price: 25 },
  { id: 'rainbow', kind: 'room', slot: 'wallR', e: '🌈', name: 'Радуга', price: 40 },
  { id: 'planet', kind: 'room', slot: 'wallR', e: '🪐', name: 'Планета', price: 45 },
  { id: 'bed', kind: 'room', slot: 'floorL', e: '🛏️', name: 'Кроватка', price: 50 },
  { id: 'piano', kind: 'room', slot: 'floorL', e: '🎹', name: 'Пианино', price: 70 },
  { id: 'plant', kind: 'room', slot: 'floorR', e: '🪴', name: 'Цветок в горшке', price: 20 },
  { id: 'teddy', kind: 'room', slot: 'floorR', e: '🧸', name: 'Мишка', price: 30 },
  { id: 'cup', kind: 'room', slot: 'floorR', e: '🏆', name: 'Кубок', price: 90 },
  { id: 'rug', kind: 'room', slot: 'rug', e: '🟣', name: 'Коврик', price: 15 },
  // обои
  { id: 'w-pink', kind: 'wall', e: '🩷', name: 'Розовые', price: 0, bg: 'linear-gradient(#ffe3ef,#ffc2dc)' },
  { id: 'w-lav', kind: 'wall', e: '💜', name: 'Лавандовые', price: 20, bg: 'linear-gradient(#efe4ff,#d0bfff)' },
  { id: 'w-mint', kind: 'wall', e: '💚', name: 'Мятные', price: 20, bg: 'linear-gradient(#e6fcf5,#b2f2bb)' },
  { id: 'w-sky', kind: 'wall', e: '💙', name: 'Небо', price: 30, bg: 'linear-gradient(#e7f5ff,#a5d8ff)' },
  { id: 'w-blossom', kind: 'wall', e: '🌸', name: 'Лепестки', price: 35, bg: 'radial-gradient(ellipse 5px 8px at 22% 28%,#fff1eb 95%,transparent) 0 0/36px 46px, radial-gradient(ellipse 6px 4px at 84% 72%,#ffecef 95%,transparent) 0 0/36px 46px,linear-gradient(145deg,#ffb4ce,#ffcdb9)' },
  { id: 'w-sunset', kind: 'wall', e: '🌇', name: 'Закат', price: 30, bg: 'linear-gradient(#aa97ed,#ffb3cf 42%,#ffe497 70%)' },
  { id: 'w-ocean', kind: 'wall', e: '🫧', name: 'Пузырьки', price: 25, bg: 'radial-gradient(circle at 48% 60%,#ffffff33 0 6px,#ffffffa1 6px 7px,transparent 8px) 0 0/38px 35px,linear-gradient(#83cfef,#c1ffe5)' },
  { id: 'w-space', kind: 'wall', e: '🌌', name: 'Космос', price: 50, bg: 'radial-gradient(circle at 30% 20%,#7048e8,#2b1a5a)' },
];
const ITEM = Object.fromEntries(SHOP.map(i => [i.id, i]));
// копилка: заработано − потрачено − списано за пропущенные дни (econ.js)
const bal = () => Math.max(0, S.stars - S.spent - (S.fined || 0));

// ═════════════ Пинки в нарядах ═════════════
function pinkyOutfit(equip = S.equip) {
  const eq = {};
  for (const slot of ['head', 'face', 'neck', 'dress', 'hand']) {
    const it = ITEM[equip && equip[slot]];
    if (it && it.kind === 'wear' && it.slot === slot) eq[slot] = it.id;
  }
  if (!eq.head && typeof nyOn === 'function' && nyOn()) eq.head = 'ny-hat';
  return eq;
}
function pinkyHTML(cls = '', equip) {
  const outfit = pinkyOutfit(equip);
  return `<span class="pinky ${cls}" data-head="${outfit.head || ''}"><img alt="Пинки" draggable="false" src="${Pinky.avatar(outfit)}"></span>`;
}

// ═════════════ Общие анимации ═════════════
function overlay(html, ms, cb) {
  const o = document.createElement('div');
  o.className = 'overlay';
  o.innerHTML = html;
  document.body.appendChild(o);
  let done = false;
  const close = () => {
    if (done) return;
    done = true;
    o.classList.add('out');
    setTimeout(() => o.remove(), 300);
    if (cb) cb();
  };
  o.addEventListener('click', close);
  if (ms) setTimeout(close, ms);
  return o;
}
function rocketTo(t) {
  overlay(`<div class="sky"><i class="st s1">✦</i><i class="st s2">✦</i><i class="st s3">✦</i>
    <div class="rocket"><span class="rk">🚀</span><img src="${Pinky.avatar(pinkyOutfit())}" alt=""></div>
    <div class="ov-text">Летим на остров<br><b>«${t.title}»</b> ${t.emoji}</div></div>`, 2300);
}
function celebrate(emoji, title, sub) {
  overlay(`<div class="cele"><div class="cele-e">${emoji}</div><h1>${title}</h1><p>${sub}</p><button class="btn big">Ура! 🎉</button></div>`, 0);
  confetti();
}
function flyStar() {
  const from = document.querySelector('.ans-row, .choices'), to = document.querySelector('.top .pill');
  if (!from || !to) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
  const s = document.createElement('div');
  s.className = 'fly-star';
  s.textContent = '⭐';
  s.style.left = x0 + 'px';
  s.style.top = y0 + 'px';
  document.body.appendChild(s);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    s.style.transform = `translate(${b.left + b.width / 2 - x0}px, ${b.top + b.height / 2 - y0}px) scale(.5) rotate(360deg)`;
    s.style.opacity = '0.4';
  }));
  setTimeout(() => {
    s.remove();
    to.textContent = '⭐ ' + bal();
    to.classList.remove('bump'); void to.offsetWidth; to.classList.add('bump');
  }, 750);
}

// ═════════════ Комната Пинки ═════════════
const ownedIt = it => it.price === 0 || S.owned.includes(it.id);
const isOn = it => (it.kind === 'wear' ? S.equip[it.slot] === it.id : it.kind === 'room' ? S.room[it.slot] === it.id : (S.wall || 'w-pink') === it.id);
function toggleIt(it) {
  if (it.kind === 'wear') S.equip[it.slot] = S.equip[it.slot] === it.id ? null : it.id;
  else if (it.kind === 'room') S.room[it.slot] = S.room[it.slot] === it.id ? null : it.id;
  else S.wall = it.id;
}
function roomScene(preview) {
  // Примерка не трогает сохранённые вещи даже при уходе с экрана.
  const wall = preview && preview.kind === 'wall' ? preview : ITEM[S.wall] || ITEM['w-pink'];
  const outfit = preview && preview.kind === 'wear' ? {...S.equip, [preview.slot]: preview.id} : S.equip;
  const decor = preview && preview.kind === 'room' ? {...S.room, [preview.slot]: preview.id} : S.room;
  const spot = slot => {
    const it = ITEM[decor[slot]];
    if (!it || it.slot !== slot || it.kind !== 'room') return '';
    return `<span class="ri ri-${slot}" data-decor="${it.id}">${Art.img(it.id)}</span>`;
  };
  const petals = decor.floorR === 'sakura' ? `<span class="petals" aria-hidden="true">${Art.times(7,i=>`<i style="left:${72+i*3.6}%;animation-delay:-${(i*1.7).toFixed(1)}s"></i>`)}</span>` : '';
  return `<div class="room" style="background:${wall.bg}">
    ${Art.img('studio','studio')}${['rug','ceil','wallL','wallR','floorL','floorR'].map(spot).join('')}
    <i class="floor-shadow"></i>${pinkyHTML('big',outfit)}${petals}</div>`;
}
// Режим просмотра показывает и текущую бесплатную примерку. Крупный план двигается пальцем.
function admireRoom(preview) {
  const view = document.createElement('dialog');
  view.className = 'room-view';
  view.setAttribute('aria-label', 'Комната Пинки');
  view.innerHTML = `<div class="look-frame"><div class="look-picture">${roomScene(preview)}</div></div>
    <div class="look-buttons"><button data-zoom>Увеличить</button><button data-close>Назад</button></div>`;
  app.appendChild(view);
  const frame = view.querySelector('.look-frame');
  if (view.showModal) view.showModal();
  else view.setAttribute('open','');
  view.onclose = () => view.remove();
  view.onclick = ev => {
    if (ev.target.closest('[data-zoom]')) {
      const zoom = frame.classList.toggle('zoom');
      frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
      frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
      view.querySelector('[data-zoom]').textContent = zoom ? 'Вся комната' : 'Увеличить';
    } else if (ev.target === view || ev.target.closest('[data-close]')) {
      if (view.close) view.close();
      else view.remove();
    }
  };
}

let roomTab = 'wear';
const shopGroups = {
  wear: [['head','На голову'],['dress','Одежда'],['face','Очки'],['neck','На шею'],['hand','В лапку']],
  room: [['floorL','На пол слева'],['floorR','На пол справа'],['wallL','На стену слева'],['wallR','На стену справа'],['ceil','Свет'],['rug','Ковры']],
};
function room(target) {
  const winter = typeof nyOn === 'function' && nyOn();
  const tabs = [['wear','Наряды'], ['room','Декор'], ['wall','Обои']];
  if (winter) tabs.push(['ny','Праздник']);
  if (target === 'sakura') roomTab = 'room';
  if (roomTab === 'ny' && !winter) roomTab = 'wear';
  let preview = target === 'sakura' && !ownedIt(ITEM.sakura) ? ITEM.sakura : null;
  let filter = '';
  app.innerHTML = `<div class="screen boutique"><div class="shop-top">
    ${header('Комната Пинки', '#pinky')}
    <div class="fitting"></div><div class="offer" aria-live="polite"></div>
    <div class="tabs ${winter ? 'four' : ''}">${tabs.map(([id, title])=>`<button class="tab" data-tab="${id}">${title}</button>`).join('')}</div>
    </div><div class="filters"></div><div class="shop"></div></div>`;
  const grid = app.querySelector('.shop'), filters = app.querySelector('.filters');
  const drawScene = () => {
    app.querySelector('.fitting').innerHTML = roomScene(preview)
      + '<button class="expand-room" aria-label="Рассмотреть комнату" data-look><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg></button>';
    app.querySelector('.pill').textContent = '⭐ ' + bal();
    let info = filter === 'mine' ? 'Выбери вещь из своей коллекции' : roomTab === 'wear' ? 'Нажми на вещь, чтобы её примерить' : 'Нажми, чтобы посмотреть в комнате';
    if (preview) {
      const diff = preview.price - bal();
      info = `<button class="cancel" data-cancel aria-label="Отменить примерку">×</button><b>${preview.name}</b>`
        + (diff > 0 ? `<span>Не хватает ${diff} ⭐</span>` : `<button class="buy" data-buy="${preview.id}">Купить за ${preview.price} ⭐</button>`);
    }
    app.querySelector('.offer').innerHTML = info;
    grid.querySelectorAll('.item').forEach(el => el.classList.toggle('trying', !!preview && preview.id === el.dataset.item));
  };
  function drawList() {
    const all = SHOP.filter(it => roomTab === 'ny' ? it.ny : it.kind === roomTab && (!it.ny || ownedIt(it)));
    const list = all.filter(it => !filter || (filter === 'mine' ? ownedIt(it) : it.slot === filter));
    app.querySelectorAll('[data-tab]').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.tab === roomTab);
      btn.setAttribute('aria-pressed', btn.dataset.tab === roomTab);
    });
    const groups = shopGroups[roomTab];
    const choose = groups ? `<label class="pick-area"><select aria-label="Показать вещи по месту">
      <option value="">${roomTab === 'wear' ? 'Вид наряда' : 'Место в комнате'}</option>
      ${groups.map(([key,title])=>`<option value="${key}" ${filter===key?'selected':''}>${title}</option>`).join('')}
      </select></label>` : '';
    filters.innerHTML = `<button data-filter="" aria-pressed="${!filter}">Все</button>
      <button data-filter="mine" aria-pressed="${filter==='mine'}">Мои</button>${choose}`;
    grid.innerHTML = list.length ? list.map(it => {
      const own = ownedIt(it), on = isOn(it);
      const lab = on ? (it.kind === 'wall' ? '✓ Выбрано' : '✓ Снять') : own ? (it.kind === 'wear' ? 'Надеть' : it.kind === 'room' ? 'Поставить' : 'Выбрать') : `⭐ ${it.price}`;
      const icon = it.kind === 'wall' ? `<i class="sample" style="background:${it.bg}"></i>` : Art.img(it.id);
      return `<button class="item ${own?'own':''} ${on?'on':''}" data-item="${it.id}" aria-label="${it.name}, ${own?lab:'примерить, '+it.price+' ⭐'}">
        <span class="ie">${icon}</span><b>${it.name}</b><small>${lab}</small></button>`;
    }).join('') : '<p class="empty-shop">Здесь появятся твои покупки и подарки.</p>';
    drawScene();
  }
  drawList();
  function showGroup(key) {
    filter = key;
    preview = null;
    drawList();
    window.scrollTo(0,0);
  }
  filters.onchange = ev => showGroup(ev.target.value);
  app.onclick = ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;
    if (d.look !== undefined) { admireRoom(preview); return; }
    if (d.tab || d.filter !== undefined) {
      if (d.tab) roomTab = d.tab;
      showGroup(d.filter || '');
    } else if (d.cancel !== undefined) {
      preview = null;
      drawScene();
    } else if (d.buy) {
      if (!preview || d.buy !== preview.id || ownedIt(preview) || bal() < preview.price) return;
      const bought = preview;
      S.spent += bought.price;
      S.owned.push(bought.id);
      if (!isOn(bought)) toggleIt(bought);
      preview = null;
      save(); drawList(); beep(true);
      toast(`${bought.e} ${bought.name} — теперь у Пинки!`);
    } else if (d.item) {
      const it = ITEM[d.item];
      if (ownedIt(it)) {
        preview = null;
        toggleIt(it); save(); drawList();
      } else {
        preview = preview === it ? null : it;
        drawScene();
      }
    }
  };
}

// ═════════════ Приз от брата ═════════════
function prizeProgress() {
  const p = S.prize;
  if (!p) return null;
  const got = Math.max(0, S.stars - p.start);
  return { got: Math.min(got, p.goal), goal: p.goal, done: got >= p.goal, name: p.name };
}
function prizeHTML() {
  const p = prizeProgress();
  if (!p) return '';
  if (p.done) return `<div class="prize done"><span class="pz-e">🎉</span><div class="pz-body"><b>Приз заработан: ${U.esc(p.name)}!</b><span>Покажи этот экран брату 💖</span></div></div>`;
  return `<div class="prize"><span class="pz-e">🎁</span><div class="pz-body"><b>${U.esc(p.name)}</b>
    <div class="bar"><i style="width:${Math.round(100 * p.got / p.goal)}%"></i></div>
    <span>${p.got} из ${p.goal} ⭐ · осталось ${p.goal - p.got}</span></div></div>`;
}
function prizeAdmin() {
  const p = prizeProgress();
  return `<div class="card"><h3>🎁 Приз для Лизы</h3>
    ${p ? `<p>Сейчас: <b>${U.esc(p.name)}</b> — ${p.got} из ${p.goal} ⭐ ${p.done ? '<b class="good">— заработан!</b>' : ''}</p>
      ${p.done ? '<button class="btn wide" data-act="prize-given">Приз выдан ✓</button>' : ''}
      <button class="btn ghost wide" data-act="prize-del">Отменить приз</button>`
    : `<p class="muted">Назначьте настоящую награду. Лиза увидит на главном экране полоску «сколько осталось». Звёзды считаются с момента назначения, покупки в комнате Пинки на приз не влияют.</p>
      <label class="muted">Какой приз:</label>
      <input id="pz-name" class="inp" maxlength="40" placeholder="Например: поход в кино">
      <label class="muted">Сколько звёзд нужно собрать:</label>
      <input id="pz-goal" class="inp" type="number" inputmode="numeric" min="10" max="5000" value="300">
      <p class="muted">Ориентир: урок даёт до 10 ⭐, сундучок — 5–12 ⭐, игры для отдыха — не больше 5 ⭐ в день. 300 ⭐ — это примерно 2–3 недели занятий.</p>
      <button class="btn wide" data-act="prize-set">Назначить приз</button>`}
    ${S.prizesDone.length ? `<p class="muted">Выданные призы: ${S.prizesDone.map(x => U.esc(x.name)).join(', ')}</p>` : ''}</div>`;
}
function prizeAction(a) {
  if (a === 'prize-set') {
    const name = (document.getElementById('pz-name').value || '').trim(), goal = parseInt(document.getElementById('pz-goal').value, 10);
    if (!name) { toast('Напишите, какой будет приз'); return true; }
    if (!(goal >= 10 && goal <= 5000)) { toast('Число звёзд — от 10 до 5000'); return true; }
    S.prize = { name, goal, start: S.stars, set: Date.now() };
    save(); toast('Приз назначен 🎁');
    return true;
  }
  if (a === 'prize-del') { if (confirm('Отменить приз?')) { S.prize = null; save(); } return true; }
  if (a === 'prize-given') { S.prizesDone.unshift({ name: S.prize.name, goal: S.prize.goal, t: Date.now() }); S.prize = null; save(); toast('Отлично! Можно назначить новый приз'); return true; }
  return false;
}

// ═════════════ Сундучок дня ═════════════
const chestReady = () => (S.chest || {}).date !== U.today();
function chest() {
  if (!chestReady()) {
    app.innerHTML = `<div class="screen result">${header('🎁 Сундучок дня', '#games')}
      <div class="chest-big open">🎁</div>
      ${mascotHTML('Сегодняшний сундучок уже открыт! Новый будет завтра. А пока можно поиграть или пройти урок.')}
      <button class="btn big wide" data-go="#home">На главную</button></div>`;
    return;
  }
  app.innerHTML = `<div class="screen result">${header('🎁 Сундучок дня', '#games')}
    <div class="chest-big wobble">🎁</div>
    ${mascotHTML('Реши 5 заданий — и сундучок откроется! Внутри сюрприз: звёздочки, наклейка или подарок для меня.')}
    <button class="btn big wide" data-act="go">Открыть задания ✨</button></div>`;
  app.onclick = e => { if (e.target.closest('[data-act="go"]')) startDaily(); };
}
function startDaily() {
  // новогодние уроки — только в сезон (newyear.js)
  const all = Object.values(LESSON_BY_ID).filter(l => l.topic !== 'ny' || (typeof nyOn === 'function' && nyOn())), done = all.filter(l => (S.lessons[l.id] || {}).runs);
  const pool = done.length >= 2 ? done : all;
  const curT = TOPICS.find(t => t.id === S.current), curPool = curT ? curT.lessons : null;
  const items = [1, 2, 2, 2, 3].map((level, i) => {
    const L = U.pick(curPool && i % 2 === 0 ? curPool : pool); // 3 из 5 заданий — по теме «Сейчас в школе»
    return { lessonId: L.id, level, gi: U.rnd(0, L.gens[level].length - 1) };
  });
  startSession({ mode: 'daily', title: 'Задание дня', items, back: '#games' });
}
function chestReward() {
  const r = Math.random(), free = SHOP.filter(i => i.price > 0 && i.price <= 40 && !S.owned.includes(i.id) && (!i.ny || (typeof nyOn === 'function' && nyOn())));
  if (r < 0.3 && free.length) { const it = U.pick(free); S.owned.push(it.id); return { e: it.e, text: `Подарок для Пинки: ${it.name}! Найди его в комнате Пинки.` }; }
  if (r < 0.55) { const s = giveSticker(); return { e: s, text: 'Новая наклейка в альбом!' }; }
  const n = U.rnd(5, 12); S.stars += n;
  return { e: '⭐', text: `${n} ${U.plural(n, 'звёздочка', 'звёздочки', 'звёздочек')} в копилку!` };
}
function chestOpen() {
  S.chest = { date: U.today() };
  S.tokens = Math.min(5, (S.tokens || 0) + 1);
  const rw = chestReward();
  save();
  app.innerHTML = `<div class="screen result">
    <h1>Задание дня выполнено!</h1>
    <p class="w-text">Ты решила ${P.firstOk} из ${P.items.length} с первого раза.</p>
    <button class="chest-big shake" data-act="open" aria-label="Открыть сундучок">🎁</button>
    <p class="w-text" id="ch-hint">Нажми на сундучок!</p>
    <div id="ch-prize"></div></div>`;
  app.onclick = e => {
    if (!e.target.closest('[data-act="open"]')) return;
    const c = app.querySelector('.chest-big');
    if (c.classList.contains('open')) return;
    c.classList.remove('shake'); c.classList.add('open');
    beep(true); confetti();
    document.getElementById('ch-hint').remove();
    document.getElementById('ch-prize').innerHTML = `<div class="new-sticker"><div>Внутри:</div><span>${rw.e}</span><p>${rw.text}</p><p>🎈 И ещё одна игра «Шарики»!</p></div>
      <div class="nav-col"><button class="btn big wide" data-go="#home">Ура! На главную</button></div>`;
  };
}

// ═════════════ Игра «Шарики» ═════════════
const BAL_COLORS = ['#ff5fa2', '#b197fc', '#ffd43b', '#63e6be', '#ff8787', '#74c0fc'];
function balloons() {
  const best = S.balloonBest || 0;
  if (!S.tokens) {
    app.innerHTML = `<div class="screen">${header('🎈 Шарики', '#games')}
      ${mascotHTML('Игра открывается в награду: за каждый пройденный урок и за сундучок дня. Пройди урок — и возвращайся!')}
      <div class="big-emoji center">🎈🎈🎈</div>
      <p class="center">Рекорд: <b>${best}</b></p>
      <button class="btn big wide" data-go="#home">К урокам</button></div>`;
    return;
  }
  app.innerHTML = `<div class="screen">${header('🎈 Шарики', '#games')}
    ${mascotHTML('Наверху пример. Лопай шарик с правильным ответом, пока он не улетел! Ошибёшься — потеряешь сердечко.')}
    <div class="big-emoji center">🎈🎈🎈</div>
    <p class="center">Игр в запасе: <b>${S.tokens}</b> · Рекорд: <b>${best}</b></p>
    <button class="btn big wide" data-act="play">Играть!</button></div>`;
  app.onclick = e => { if (e.target.closest('[data-act="play"]')) balloonRun(); };
}
function balloonOptions(ans) {
  const set = new Set([ans]);
  const cands = U.shuffle([ans + 1, ans - 1, ans + 10, ans - 10, ans + 2, ans - 2, ans * 2, Math.floor(ans / 2), ans + 5]);
  for (const c of cands) { if (set.size >= 4) break; if (c > 0 && c !== ans) set.add(c); }
  while (set.size < 4) set.add(ans + set.size * 3);
  return U.shuffle([...set]);
}
function balloonRun() {
  S.tokens--; save();
  let score = 0, lives = 3, round = 0, dur = 7, busy = false;
  app.innerHTML = `<div class="screen bal-screen">
    <header class="top"><button class="icon-btn" data-go="#games" aria-label="Выйти">✕</button>
      <div class="bal-q" id="bq"></div><div class="pill" id="bs">🎈 0</div></header>
    <div class="lives" id="bl"></div>
    <div class="sky-field" id="bf"></div></div>`;
  const f = document.getElementById('bf');
  const drawLives = () => { document.getElementById('bl').textContent = '❤️'.repeat(lives) + '🤍'.repeat(3 - lives); };
  const end = () => {
    stopTimers();
    const rec = score > (S.balloonBest || 0);
    S.balloonBest = Math.max(S.balloonBest || 0, score);
    const add = Math.floor(score / 4);
    S.stars += add;
    save();
    app.innerHTML = `<div class="screen result"><h1>${rec ? 'Новый рекорд! 🏆' : 'Игра окончена!'}</h1>
      <div class="big-emoji">🎈</div>
      ${mascotHTML(`Ты лопнула ${score} ${U.plural(score, 'шарик', 'шарика', 'шариков')}!${add ? ` +${add} ⭐ в копилку.` : ''}`, 'happy')}
      <div class="nav-col">${S.tokens ? `<button class="btn big wide" data-go="#balloons">Ещё раз (осталось ${S.tokens})</button>` : ''}
      <button class="btn ghost wide" data-go="#home">На главную</button></div></div>`;
    if (rec) confetti();
  };
  const lose = () => {
    lives--; drawLives(); beep(false);
    if (lives <= 0) { later(end, 400); return true; }
    return false;
  };
  const next = () => {
    round++;
    const my = round;
    const g = U.pick([SPEED_MODES.mul, SPEED_MODES.div, SPEED_MODES.mix]).gen();
    document.getElementById('bq').textContent = g[0] + ' = ?';
    const opts = balloonOptions(g[1]);
    f.innerHTML = opts.map((v, i) => `<button class="bal" data-v="${v}" style="left:${4 + i * 24}%;background:${BAL_COLORS[(i + round) % BAL_COLORS.length]};animation-duration:${(dur + Math.random() * 1.2).toFixed(2)}s;animation-delay:${(Math.random() * 0.5).toFixed(2)}s">${U.fmt(v)}</button>`).join('');
    f.querySelectorAll('.bal').forEach(b => {
      b.addEventListener('animationend', ev => {
        if (ev.animationName !== 'rise' || my !== round || busy) return;
        if (Number(b.dataset.v) === g[1]) { if (!lose()) next(); }
      });
      b.addEventListener('click', () => {
        if (my !== round || busy || b.classList.contains('popped')) return;
        if (Number(b.dataset.v) === g[1]) {
          busy = true; b.classList.add('popped'); beep(true);
          score++; document.getElementById('bs').textContent = '🎈 ' + score;
          dur = Math.max(3.6, dur - 0.18);
          later(() => { busy = false; next(); }, 280);
        } else {
          b.classList.add('nope');
          if (lose()) { busy = true; }
        }
      });
    });
  };
  drawLives();
  next();
}
