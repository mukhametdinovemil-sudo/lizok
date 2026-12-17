'use strict';
// Векторные рисунки интерфейса и магазина. Один рисунок используется и в каталоге,
// и в самой сцене. У каждой картинки собственные <defs>, в документе нет повторных id.
const Art = (() => {
  const palette = {
    gold: ['#fff9a6', '#ffd451', '#ff982c'], peach: ['#fff2c5', '#ffb079', '#ed7271'],
    rose: ['#ffb9d9', '#ff72ab', '#db407f'], berry: ['#ff8f99', '#fa4773', '#bf275e'],
    petal: ['#fff9f7', '#ffdfeb', '#ffa7cd'], grape: ['#e4ccff', '#b18bff', '#795ad7'],
    iris: ['#b4a9ff', '#8071e5', '#564096'], mint: ['#b9fff1', '#5ddfc0', '#23a5a3'],
    sky: ['#d4fbff', '#7fdcff', '#5489e1'], blue: ['#acd7ff', '#718bf4', '#5852b8'],
    leaf: ['#e1ffae', '#8cdf96', '#39ac89'], pearl: ['#ffffff', '#fff9f5', '#dfd7fa'],
    wood: ['#ffe2ae', '#f7af85', '#db8170'], plum: ['#9974bc', '#664595', '#462e69'],
    fur: ['#ffd2e4', '#ff9bc6', '#f469a6'], irisEye: ['#321d46', '#422052', '#994783'],
    night: ['#5b4bba', '#a379e4', '#fcbce2'], day: ['#7ccffa', '#baeaff', '#fff4cf'],
    dawn: ['#ada7ff', '#ffcae7', '#ffe1b4'], sea: ['#80b3de', '#7ed4e8', '#bbfff4'],
  };
  const defs = {};
  for (const [id, colors] of Object.entries(palette)) {
    const stops = colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('');
    defs[id] = id === 'fur' ? `<radialGradient id="fur" cx=".38" cy=".25" r=".81">${stops}</radialGradient>`
      : `<linearGradient id="${id}" x2="0" y2="1">${stops}</linearGradient>`;
  }
  const ink = c => palette[c] ? `url(#${c})` : c;
  const paint = (fill, stroke, w) => `fill="${ink(fill)}"` + (stroke ? ` stroke="${ink(stroke)}" stroke-width="${w || 1.8}"` : '');
  const p = (d, f, s, w) => `<path d="${d}" ${paint(f, s, w)}/>`;
  const l = (d, s, w = 2) => p(d, 'none', s, w);
  const c = (x, y, r, f, s, w) => `<circle cx="${x}" cy="${y}" r="${r}" ${paint(f, s, w)}/>`;
  const e = (x, y, rx, ry, f, s, w) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(f, s, w)}/>`;
  const r = (x, y, w, h, rx, f, s, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${paint(f, s, sw)}/>`;
  const g = (tr, d, opacity = 1) => `<g transform="${tr}" opacity="${opacity}">${d}</g>`;
  const at = (x, y, scale, d, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${scale})`, d);
  const both = (d, width = 160) => d + g(`translate(${width} 0) scale(-1 1)`, d);
  const times = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const star = (x, y, k, fill = 'gold', stroke = '#eb9238', a = 0) => at(x, y, k,
    p('M-2-9 Q0-13 2-9L4-5 9-4 Q13-3 10 0L7 3 8 8 Q8 12 4 10L0 8-4 10 Q-8 12-8 8L-7 3-10 0Q-13-3-9-4L-4-5Z', fill, stroke, 1.25)
    + l('M-7-1L-3-2 -1-5', '#fff9cc', 1.5), a);
  const spark = (x, y, k, f = '#fff') => at(x, y, k, p('M0-9 Q1-1 7 0 Q1 1 0 9 Q-1 1-7 0 Q-1-1 0-9', f));
  const heart = (x, y, k, f = 'rose', s = '#d04888', a = 0) => at(x,y,k,
    p('M0 10C-21-2-9-16 0-7C9-16 21-2 0 10Z', f, s, 1.5) + l('M-7-4Q-6-7-4-6','#fff',2), a);
  const flower = (x,y,k,f = 'petal',s = '#f27aa4',a = 0) => at(x,y,k,
    times(5, i => g(`rotate(${72*i})`,p('M-1 1C-8-4-4-14 0-10C4-14 8-4 1 1Z', f, s, .8)))
    + c(0,0,3.2,'gold','#ee8a5f',.7) + c(-1,-1,1.2,'#fffdeb'),a);
  const moon = (x,y,k,a=0) => at(x,y,k,p('M3-18A19 19 0 1 0 18 9Q-7 10 3-18Z','gold','#ed9743',1.6)
    + l('M-5-11Q-13-6-12 2','#fff9cb',2.7) + spark(10,-7,.85,'#ffe785'),a);
  function svg(box, body) {
    const used = Object.keys(defs).filter(id => body.includes(`url(#${id})`)).map(id => defs[id]).join('');
    const [, , w, h] = box.split(' ').map(Number);
    const data = `<svg xmlns="http://www.w3.org/2000/svg" width="${w*3}" height="${h*3}" viewBox="${box}" stroke-linecap="round" stroke-linejoin="round"><defs>${used}</defs>${body}</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(data);
  }
  const pictures = new Map();
  const add = (id, box, shape) => pictures.set(id, {box,shape});
  function src(id) {
    const pic = pictures.get(id);
    if (!pic) return '';
    if (!pic.src) pic.src = svg(pic.box, pic.shape);
    return pic.src;
  }
  const shape = id => (pictures.get(id) || {}).shape || '';
  const img = (id, cls = '') => `<img class="${cls}" alt="" draggable="false" src="${src(id)}">`;
  return { p,l,c,e,r,g,at,both,times,star,spark,heart,flower,moon,svg,add,src,img,shape };
})();
