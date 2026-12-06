/* Figures: illustrations made for this app (img/*.webp, no text in them),
   with numbered markers drawn on top.
   Coordinates are in image pixels; vb = SVG viewBox [x, y, w, h], wider than the image
   when the numbers need room at the sides. Each mark: key, x/y = point on the drawing,
   lx/ly = centre of the number bubble. */
(function () {
  'use strict';

  const FIGS = {
    koerper: { img: 'img/koerper.webp', iw: 800, ih: 1200, vb: [-130, 0, 1060, 1200], marks: [
      { key: 'kopf', x: 400, y: 108, lx: 720, ly: 70 },
      { key: 'rumpf', x: 440, y: 400, lx: 720, ly: 290 },
      { key: 'arme', x: 220, y: 480, lx: -70, ly: 440 },
      { key: 'beine', x: 460, y: 760, lx: 870, ly: 780 },
      { key: 'auge', x: 355, y: 138, lx: 170, ly: 90 },
      { key: 'ohr', x: 482, y: 152, lx: 720, ly: 140 },
      { key: 'nase', x: 400, y: 168, lx: 170, ly: 210 },
      { key: 'mund', x: 405, y: 196, lx: 720, ly: 220 },
      { key: 'brust', x: 440, y: 320, lx: 720, ly: 300 },
      { key: 'bauch', x: 400, y: 500, lx: 870, ly: 470 },
      { key: 'becken', x: 330, y: 640, lx: -70, ly: 800 },
      { key: 'oberarm', x: 258, y: 410, lx: -70, ly: 330 },
      { key: 'ellbogen', x: 546, y: 455, lx: 870, ly: 400 },
      { key: 'unterarm', x: 218, y: 505, lx: -70, ly: 500 },
      { key: 'handgelenk', x: 610, y: 565, lx: 870, ly: 540 },
      { key: 'hand', x: 160, y: 615, lx: -70, ly: 640 },
      { key: 'finger', x: 655, y: 668, lx: 870, ly: 680 },
      { key: 'oberschenkel', x: 330, y: 770, lx: -70, ly: 900 },
      { key: 'knie', x: 458, y: 825, lx: 870, ly: 830 },
      { key: 'unterschenkel', x: 315, y: 950, lx: -70, ly: 1000 },
      { key: 'fussgelenk', x: 472, y: 1078, lx: 870, ly: 1040 },
      { key: 'fuss', x: 290, y: 1115, lx: -70, ly: 1110 },
      { key: 'zehen', x: 500, y: 1152, lx: 870, ly: 1160 },
    ] },
    skelett: { img: 'img/skelett.webp', iw: 800, ih: 1200, vb: [-130, 0, 1060, 1200], marks: [
      { key: 'schaedel', x: 440, y: 60, lx: 720, ly: 50 },
      { key: 'schluesselbein', x: 322, y: 236, lx: -70, ly: 215 },
      { key: 'rippen', x: 470, y: 340, lx: 870, ly: 330 },
      { key: 'wirbelsaeule', x: 402, y: 192, lx: 720, ly: 170 },
      { key: 'oberarmknochen', x: 245, y: 330, lx: -70, ly: 330 },
      { key: 'elle', x: 584, y: 505, lx: 870, ly: 470 },
      { key: 'speiche', x: 190, y: 500, lx: -70, ly: 480 },
      { key: 'becken', x: 455, y: 505, lx: 400, ly: 690 },
      { key: 'handknochen', x: 625, y: 585, lx: 870, ly: 590 },
      { key: 'fingerknochen', x: 125, y: 655, lx: -70, ly: 660 },
      { key: 'oberschenkelknochen', x: 477, y: 680, lx: 870, ly: 720 },
      { key: 'schienbein', x: 333, y: 950, lx: 397, ly: 930 },
      { key: 'wadenbein', x: 488, y: 930, lx: 870, ly: 930 },
      { key: 'fussknochen', x: 320, y: 1090, lx: -70, ly: 1080 },
      { key: 'zehenknochen', x: 490, y: 1158, lx: 870, ly: 1160 },
    ] },
    organe: { img: 'img/organe.webp', iw: 900, ih: 1200, vb: [-130, 0, 1160, 1200], marks: [
      { key: 'gehirn', x: 450, y: 120, lx: 760, ly: 70 },
      { key: 'lunge', x: 345, y: 610, lx: 100, ly: 430 },
      { key: 'herz', x: 478, y: 625, lx: 800, ly: 430 },
      { key: 'magen', x: 505, y: 745, lx: 975, ly: 750 },
      { key: 'darm', x: 420, y: 930, lx: 100, ly: 1160 },
      { key: 'haut', x: 168, y: 770, lx: -70, ly: 700 },
    ] },
    wirbel: { img: 'img/wirbel.webp', iw: 1200, ih: 900, vb: [0, 0, 1200, 920], marks: [
      { key: 'wirbel', x: 760, y: 380, lx: 1060, ly: 380 },
      { key: 'bandscheibe', x: 800, y: 492, lx: 1060, ly: 530 },
      { key: 'nervenstrang', x: 542, y: 862, lx: 250, ly: 870 },
      { key: 'nerv', x: 445, y: 512, lx: 120, ly: 470 },
    ] },
    gelenke: { vb: [0, 0, 1440, 760], marks: [], base:
      '<image href="img/kugel.webp" x="0" y="50" width="700" height="700"/>' +
      '<image href="img/scharnier.webp" x="740" y="50" width="700" height="700"/>' +
      '<rect x="4" y="4" width="692" height="752" rx="30" fill="none" stroke="#c9d3e0" stroke-width="4"/>' +
      '<rect x="744" y="4" width="692" height="752" rx="30" fill="none" stroke="#c9d3e0" stroke-width="4"/>' +
      '<text x="40" y="90" font-size="64" font-weight="700" fill="#33415c" font-family="system-ui,sans-serif">A</text>' +
      '<text x="780" y="90" font-size="64" font-weight="700" fill="#33415c" font-family="system-ui,sans-serif">B</text>' },
  };

  /* opts: keys (marks to show, numbered 1..n in that order), hi, cls */
  function render(id, opts) {
    opts = opts || {};
    const f = FIGS[id];
    const [vx, vy, vw, vh] = f.vb;
    const r = vw * 0.04, lw = vw * 0.0035, dr = vw * 0.008, fs = r * 1.15;
    const keys = opts.keys || f.marks.map(m => m.key);
    let marks = '';
    keys.forEach((k, i) => {
      const m = f.marks.find(mm => mm.key === k);
      if (!m) return;
      const n = i + 1;
      marks += `<g class="mk${opts.hi === k ? ' hi' : ''}" data-key="${k}" data-n="${n}">` +
        `<line x1="${m.x}" y1="${m.y}" x2="${m.lx}" y2="${m.ly}" style="stroke-width:${lw}"/>` +
        `<circle class="dot" cx="${m.x}" cy="${m.y}" r="${dr}" style="stroke:#fff;stroke-width:${lw * 0.8}"/>` +
        `<circle class="bub" cx="${m.lx}" cy="${m.ly}" r="${r}" style="stroke-width:${lw * 1.3}"/>` +
        `<text x="${m.lx}" y="${m.ly + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px">${n}</text></g>`;
    });
    const base = f.img ? `<image href="${f.img}" x="0" y="0" width="${f.iw}" height="${f.ih}"/>` : f.base;
    return `<svg class="fig ${opts.cls || ''}" viewBox="${vx} ${vy} ${vw} ${vh}" role="img" xmlns="http://www.w3.org/2000/svg">` +
      base + marks + `</svg>`;
  }

  window.FIGS = { render, list: FIGS };
})();
