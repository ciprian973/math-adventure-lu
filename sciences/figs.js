/* Own schematic drawings (not copied from the textbook).
   Each figure: base SVG + marks {key, x, y (point on the drawing), lx, ly (number bubble)}. */
(function () {
  'use strict';
  const SKIN = '#f3d2b3', SKIN_L = '#b9876a', BONE = '#f4ecd8', BONE_L = '#9c8a66';

  function mirror(x) { return 300 - x; }

  /* ---------- body (regions and parts) ---------- */
  function limb(x1, y1, x2, y2, w) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${SKIN_L}" stroke-width="${w + 3}" stroke-linecap="round"/>` +
           `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${SKIN}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function bodySide(m) {
    const X = m ? mirror : (x => x);
    let s = '';
    // arm
    s += limb(X(104), 116, X(84), 205, 24);
    s += limb(X(84), 205, X(72), 285, 19);
    s += `<ellipse cx="${X(70)}" cy="${306}" rx="13" ry="17" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="1.5"/>`;
    for (let i = 0; i < 4; i++) {
      const fx = X(61 + i * 6);
      s += limb(fx, 318, fx + (m ? 1 : -1) * (i - 1.5), 340 - Math.abs(i - 1.5) * 3, 4);
    }
    s += limb(X(80), 300, X(87), 318, 4); // thumb (outer side, palm forward)
    // leg
    s += limb(X(130), 300, X(127), 398, 34);
    s += limb(X(127), 398, X(126), 486, 25);
    s += `<path d="M${X(112)},492 Q${X(110)},510 ${X(118)},514 L${X(136)},514 Q${X(142)},508 ${X(139)},490 Z" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="1.5"/>`;
    for (let i = 0; i < 5; i++) s += `<circle cx="${X(116 + i * 5)}" cy="517" r="3" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="1"/>`;
    return s;
  }
  const BODY = (function () {
    let s = '';
    s += bodySide(false) + bodySide(true);
    // trunk
    s += `<path d="M100,112 Q150,100 200,112 L198,180 Q194,230 192,272 Q190,300 176,312 L124,312 Q110,300 108,272 Q106,230 102,180 Z" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="2"/>`;
    s += `<path d="M112,272 Q150,284 188,272" fill="none" stroke="${SKIN_L}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    s += `<circle cx="150" cy="232" r="2.5" fill="${SKIN_L}"/>`;
    s += `<path d="M128,150 Q138,160 146,152 M154,152 Q162,160 172,150" fill="none" stroke="${SKIN_L}" stroke-width="1.2"/>`;
    // neck + head
    s += `<rect x="139" y="88" width="22" height="22" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="1.5"/>`;
    s += `<ellipse cx="116" cy="58" rx="7" ry="12" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="1.5"/>`;
    s += `<ellipse cx="184" cy="58" rx="7" ry="12" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="1.5"/>`;
    s += `<ellipse cx="150" cy="55" rx="34" ry="40" fill="${SKIN}" stroke="${SKIN_L}" stroke-width="2"/>`;
    s += `<path d="M118,40 Q150,4 182,40 Q176,22 150,18 Q124,22 118,40 Z" fill="#8a5a3b"/>`;
    s += `<ellipse cx="137" cy="50" rx="5" ry="3.5" fill="#fff" stroke="#555"/><circle cx="137" cy="50" r="2" fill="#3a5a8a"/>`;
    s += `<ellipse cx="163" cy="50" rx="5" ry="3.5" fill="#fff" stroke="#555"/><circle cx="163" cy="50" r="2" fill="#3a5a8a"/>`;
    s += `<path d="M150,54 L146,66 L153,67" fill="none" stroke="${SKIN_L}" stroke-width="1.5"/>`;
    s += `<path d="M140,77 Q150,84 160,77" fill="none" stroke="#b5524f" stroke-width="2.2" stroke-linecap="round"/>`;
    return s;
  })();

  /* ---------- skeleton (front view, palms forward) ---------- */
  function bone(x1, y1, x2, y2, w) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BONE_L}" stroke-width="${w + 2.5}" stroke-linecap="round"/>` +
           `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BONE}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function knob(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.3"/>`; }
  function skelSide(m) {
    const X = m ? mirror : (x => x);
    const sg = m ? -1 : 1;
    let s = '';
    // clavicle
    s += bone(X(143), 114, X(102), 106, 5);
    // ribs (behind sternum)
    for (let i = 0; i < 9; i++) {
      const y = 124 + i * 9.5;
      const w = 34 + Math.min(i, 5) * 3 - Math.max(0, i - 6) * 4;
      s += `<path d="M${X(146)},${y} Q${X(150 - w - 6)},${y - 6} ${X(150 - w)},${y + 12}" fill="none" stroke="${BONE_L}" stroke-width="5.5" stroke-linecap="round"/>`;
      s += `<path d="M${X(146)},${y} Q${X(150 - w - 6)},${y - 6} ${X(150 - w)},${y + 12}" fill="none" stroke="${BONE}" stroke-width="3.5" stroke-linecap="round"/>`;
    }
    // upper arm
    s += bone(X(100), 114, X(88), 202, 8) + knob(X(99), 113, 7);
    // forearm: radius (Speiche) outer/thumb side, ulna (Elle) inner
    s += bone(X(83), 212, X(70), 284, 5);   // Speiche
    s += bone(X(93), 210, X(84), 286, 5);   // Elle
    s += knob(X(89), 207, 6);
    // hand: carpals
    for (let i = 0; i < 4; i++) s += knob(X(69 + i * 5), 294 + (i % 2) * 3, 3.2);
    for (let i = 0; i < 4; i++) s += knob(X(70 + i * 5), 301 - (i % 2) * 2, 3);
    // metacarpals + fingers
    for (let i = 0; i < 4; i++) {
      const bx = 67 + i * 6;
      s += bone(X(bx), 306, X(bx - (1.5 - i) * 1.5), 322, 2.6);
      s += bone(X(bx - (1.5 - i) * 1.5), 325, X(bx - (1.5 - i) * 2.6), 343 - Math.abs(i - 1.5) * 3, 2.2);
    }
    s += bone(X(64), 304, X(57), 316, 2.6) + bone(X(56), 319, X(52), 330, 2.2); // thumb, outer side
    // femur
    s += bone(X(124), 300, X(129), 400, 10) + knob(X(122), 297, 8);
    s += knob(X(129), 404, 8);
    s += `<ellipse cx="${X(129)}" cy="410" rx="7" ry="6" fill="#fffaf0" stroke="${BONE_L}" stroke-width="1.3"/>`;
    // tibia (Schienbein) inner + thick, fibula (Wadenbein) outer + thin
    s += bone(X(132), 420, X(132), 498, 8);
    s += bone(X(119), 422, X(122), 496, 3.5);
    // foot (seen from the front)
    for (let i = 0; i < 3; i++) s += knob(X(121 + i * 6), 506, 3.5);
    for (let i = 0; i < 5; i++) {
      const bx = 116 + i * 5;
      s += bone(X(bx + 2), 512, X(bx), 526, 2.5);
      s += bone(X(bx), 529, X(bx - 0.5), 540, 2.3);
    }
    void sg;
    return s;
  }
  const SKEL = (function () {
    let s = '';
    // spine (behind)
    for (let y = 92; y < 284; y += 8.5) s += `<rect x="144" y="${y}" width="12" height="6.5" rx="2" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.1"/>`;
    s += skelSide(false) + skelSide(true);
    // sternum
    s += `<rect x="146" y="116" width="8" height="66" rx="3" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.2"/>`;
    // pelvis
    s += `<path d="M150,262 C126,252 102,258 103,282 C104,300 122,312 140,322 L160,322 C178,312 196,300 197,282 C198,258 174,252 150,262 Z" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.5"/>`;
    s += `<ellipse cx="132" cy="300" rx="7" ry="9" fill="#fff" stroke="${BONE_L}"/><ellipse cx="168" cy="300" rx="7" ry="9" fill="#fff" stroke="${BONE_L}"/>`;
    s += `<path d="M144,266 L156,266 L153,296 L147,296 Z" fill="${BONE}" stroke="${BONE_L}" stroke-width="1"/>`;
    // skull
    s += `<ellipse cx="150" cy="48" rx="30" ry="34" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.6"/>`;
    s += `<path d="M131,66 Q133,92 150,94 Q167,92 169,66" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.5"/>`;
    s += `<ellipse cx="139" cy="50" rx="7" ry="6" fill="#5b4b3a"/><ellipse cx="161" cy="50" rx="7" ry="6" fill="#5b4b3a"/>`;
    s += `<path d="M150,58 L146,68 L154,68 Z" fill="#5b4b3a"/>`;
    s += `<path d="M139,80 L161,80" stroke="${BONE_L}" stroke-width="1"/>`;
    for (let i = 0; i < 6; i++) s += `<line x1="${140 + i * 4}" y1="76" x2="${140 + i * 4}" y2="84" stroke="${BONE_L}" stroke-width="0.8"/>`;
    return s;
  })();

  /* ---------- organs ---------- */
  const ORG = (function () {
    let s = '';
    // outline: head + torso + stub arms (this outline is the skin)
    s += `<path d="M150,6 C120,6 112,30 113,52 C114,72 124,86 136,92 L136,106 C108,110 88,114 80,132 L68,250 L84,252 L96,160 L100,262 Q104,330 150,334 Q196,330 200,262 L204,160 L216,252 L232,250 L220,132 C212,114 192,110 164,106 L164,92 C176,86 186,72 187,52 C188,30 180,6 150,6 Z" fill="#fbe4cf" stroke="${SKIN_L}" stroke-width="4"/>`;
    // brain
    s += `<path d="M126,42 C124,24 140,14 152,16 C168,14 178,26 176,42 C178,52 168,58 152,56 C138,58 126,54 126,42 Z" fill="#f2b7c1" stroke="#b56a7a" stroke-width="1.5"/>`;
    s += `<path d="M134,32 q6,-6 10,2 q4,8 10,0 q6,-8 12,2 M132,44 q8,-6 14,2 q6,6 12,-2 q6,-6 12,2 M151,18 L151,55" fill="none" stroke="#b56a7a" stroke-width="1.2"/>`;
    // lungs
    s += `<path d="M142,128 C120,126 108,150 108,178 C108,200 116,212 140,206 C146,190 146,150 142,128 Z" fill="#eaa3ad" stroke="#a95663" stroke-width="1.5"/>`;
    s += `<path d="M158,128 C180,126 192,150 192,178 C192,200 184,212 160,206 C154,190 154,150 158,128 Z" fill="#eaa3ad" stroke="#a95663" stroke-width="1.5"/>`;
    s += `<path d="M150,108 L150,126 M150,126 L142,134 M150,126 L158,134" stroke="#c9c2b6" stroke-width="5" stroke-linecap="round"/>`;
    // heart (between the lungs, a little to the body's left = viewer's right)
    s += `<path d="M156,166 C150,156 136,160 140,174 C142,184 156,194 162,200 C170,190 180,182 180,172 C182,160 166,156 162,166 Z" fill="#d2343f" stroke="#8a1a22" stroke-width="1.5"/>`;
    // stomach (body's left = viewer's right, under the lung)
    s += `<path d="M168,214 C188,210 196,226 190,242 C184,256 164,258 150,250 C142,246 140,238 148,236 C158,240 170,238 172,228 C174,222 168,220 168,214 Z" fill="#f0c98f" stroke="#a8803f" stroke-width="1.5"/>`;
    // intestines
    s += `<path d="M118,262 L118,312 L182,312 L182,262 L150,262" fill="none" stroke="#c48a5a" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<path d="M130,272 q10,-8 20,0 q10,8 20,0 M130,284 q10,8 20,0 q10,-8 20,0 M130,296 q10,-8 20,0 q10,8 20,0" fill="none" stroke="#e6a57a" stroke-width="5" stroke-linecap="round"/>`;
    return s;
  })();

  /* ---------- joints ---------- */
  const JOINT = (function () {
    let s = '';
    // panel A: ball and socket
    s += `<rect x="6" y="6" width="138" height="188" rx="12" fill="#f7f9fc" stroke="#c9d3e0"/>`;
    s += `<text x="20" y="30" font-size="18" font-weight="700" fill="#33415c">A</text>`;
    s += `<path d="M40,40 L110,40 L110,70 Q112,96 98,104 Q75,82 52,104 Q38,96 40,70 Z" fill="${BONE}" stroke="${BONE_L}" stroke-width="2"/>`; // socket bone
    s += `<path d="M50,104 Q75,74 100,104" fill="none" stroke="${BONE_L}" stroke-width="2"/>`;
    s += `<circle cx="75" cy="104" r="19" fill="#fff6e0" stroke="${BONE_L}" stroke-width="2"/>`;
    s += bone(75, 120, 75, 176, 18);
    s += `<path d="M40,150 A40,14 0 1 0 110,150" fill="none" stroke="#2f7de1" stroke-width="2.5" marker-end="url(#arr)"/>`;
    s += `<path d="M44,136 A40,14 0 0 1 106,136" fill="none" stroke="#2f7de1" stroke-width="2.5" stroke-dasharray="4 3"/>`;
    // panel B: hinge
    s += `<rect x="156" y="6" width="138" height="188" rx="12" fill="#f7f9fc" stroke="#c9d3e0"/>`;
    s += `<text x="170" y="30" font-size="18" font-weight="700" fill="#33415c">B</text>`;
    s += bone(225, 40, 225, 92, 22);
    s += `<rect x="206" y="88" width="38" height="20" rx="10" fill="#fff6e0" stroke="${BONE_L}" stroke-width="2"/>`;
    s += `<line x1="206" y1="98" x2="244" y2="98" stroke="${BONE_L}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    s += `<path d="M204,112 Q225,100 246,112 L240,122 L210,122 Z" fill="${BONE}" stroke="${BONE_L}" stroke-width="2"/>`;
    s += bone(225, 122, 225, 176, 18);
    s += `<path d="M262,170 A50,50 0 0 0 262,116" fill="none" stroke="#2f7de1" stroke-width="2.5" marker-end="url(#arr)"/>`;
    s += `<path d="M262,116 A50,50 0 0 1 262,170" fill="none" stroke="#2f7de1" stroke-width="2.5" marker-end="url(#arr)" stroke-dasharray="0"/>`;
    return s;
  })();

  /* ---------- spine segment (side view) ---------- */
  const SPINE = (function () {
    let s = '';
    const top = 30;
    // nerve cord behind the vertebral bodies
    s += `<rect x="158" y="10" width="16" height="300" rx="8" fill="#f5d76e" stroke="#b89b2e" stroke-width="1.5"/>`;
    for (let i = 0; i < 4; i++) {
      const y = top + i * 68;
      // vertebral body
      s += `<rect x="70" y="${y}" width="80" height="48" rx="10" fill="${BONE}" stroke="${BONE_L}" stroke-width="2"/>`;
      // arch + spinous process behind the cord
      s += `<path d="M150,${y + 6} L182,${y + 6} L226,${y + 26} L222,${y + 38} L182,${y + 30} L150,${y + 34} Z" fill="${BONE}" stroke="${BONE_L}" stroke-width="1.6" opacity="0.92"/>`;
      if (i < 3) {
        // disc
        s += `<rect x="72" y="${y + 51}" width="76" height="14" rx="7" fill="#9cc7ea" stroke="#4f86b5" stroke-width="1.6"/>`;
        // nerve leaving between two vertebrae
        s += `<path d="M168,${y + 58} C200,${y + 62} 230,${y + 70} 280,${y + 88}" fill="none" stroke="#e0b52a" stroke-width="4" stroke-linecap="round"/>`;
        s += `<path d="M250,${y + 77} l12,-2 M262,${y + 82} l10,8" fill="none" stroke="#e0b52a" stroke-width="2.5" stroke-linecap="round"/>`;
      }
    }
    s += `<rect x="158" y="10" width="16" height="300" rx="8" fill="#f5d76e" fill-opacity="0.55" stroke="#b89b2e" stroke-width="1.5"/>`;
    return s;
  })();

  const FIGS = {
    koerper: { w: 300, h: 530, base: BODY, marks: [
      { key: 'kopf', x: 150, y: 40, lx: 245, ly: 30 },
      { key: 'rumpf', x: 150, y: 200, lx: 245, ly: 190 },
      { key: 'arme', x: 80, y: 240, lx: 22, ly: 240 },
      { key: 'beine', x: 172, y: 360, lx: 245, ly: 360 },
      { key: 'auge', x: 137, y: 50, lx: 60, ly: 40 },
      { key: 'ohr', x: 184, y: 62, lx: 245, ly: 70 },
      { key: 'nase', x: 149, y: 63, lx: 60, ly: 70 },
      { key: 'mund', x: 154, y: 80, lx: 245, ly: 100 },
      { key: 'brust', x: 165, y: 145, lx: 245, ly: 140 },
      { key: 'bauch', x: 150, y: 240, lx: 245, ly: 236 },
      { key: 'becken', x: 132, y: 292, lx: 22, ly: 300 },
      { key: 'oberarm', x: 94, y: 160, lx: 22, ly: 150 },
      { key: 'ellbogen', x: 216, y: 205, lx: 275, ly: 205 },
      { key: 'unterarm', x: 222, y: 250, lx: 275, ly: 250 },
      { key: 'handgelenk', x: 72, y: 290, lx: 22, ly: 275 },
      { key: 'hand', x: 230, y: 305, lx: 278, ly: 300 },
      { key: 'finger', x: 64, y: 336, lx: 22, ly: 345 },
      { key: 'oberschenkel', x: 130, y: 345, lx: 22, ly: 380 },
      { key: 'knie', x: 173, y: 400, lx: 245, ly: 410 },
      { key: 'unterschenkel', x: 126, y: 450, lx: 22, ly: 450 },
      { key: 'fussgelenk', x: 175, y: 488, lx: 245, ly: 470 },
      { key: 'fuss', x: 125, y: 505, lx: 22, ly: 505 },
      { key: 'zehen', x: 184, y: 517, lx: 245, ly: 515 },
    ] },
    skelett: { w: 300, h: 550, base: SKEL, marks: [
      { key: 'schaedel', x: 166, y: 30, lx: 250, ly: 26 },
      { key: 'schluesselbein', x: 120, y: 110, lx: 30, ly: 92 },
      { key: 'rippen', x: 178, y: 160, lx: 262, ly: 140 },
      { key: 'wirbelsaeule', x: 150, y: 238, lx: 262, ly: 215 },
      { key: 'oberarmknochen', x: 95, y: 160, lx: 30, ly: 150 },
      { key: 'elle', x: 211, y: 250, lx: 270, ly: 262 },
      { key: 'speiche', x: 76, y: 250, lx: 26, ly: 238 },
      { key: 'becken', x: 120, y: 278, lx: 30, ly: 292 },
      { key: 'handknochen', x: 228, y: 300, lx: 272, ly: 304 },
      { key: 'fingerknochen', x: 75, y: 336, lx: 26, ly: 345 },
      { key: 'oberschenkelknochen', x: 172, y: 350, lx: 262, ly: 360 },
      { key: 'schienbein', x: 132, y: 455, lx: 30, ly: 420 },
      { key: 'wadenbein', x: 180, y: 455, lx: 262, ly: 440 },
      { key: 'fussknochen', x: 127, y: 508, lx: 30, ly: 490 },
      { key: 'zehenknochen', x: 183, y: 535, lx: 262, ly: 530 },
    ] },
    organe: { w: 300, h: 340, base: ORG, marks: [
      { key: 'gehirn', x: 160, y: 32, lx: 250, ly: 30 },
      { key: 'lunge', x: 122, y: 175, lx: 30, ly: 150 },
      { key: 'herz', x: 162, y: 180, lx: 268, ly: 186 },
      { key: 'magen', x: 182, y: 234, lx: 268, ly: 232 },
      { key: 'darm', x: 120, y: 300, lx: 30, ly: 300 },
      { key: 'haut', x: 72, y: 220, lx: 26, ly: 215 },
    ] },
    wirbel: { w: 300, h: 320, base: SPINE, marks: [
      { key: 'wirbel', x: 92, y: 120, lx: 30, ly: 120 },
      { key: 'bandscheibe', x: 96, y: 158, lx: 30, ly: 172 },
      { key: 'nervenstrang', x: 166, y: 290, lx: 120, ly: 302 },
      { key: 'nerv', x: 262, y: 178, lx: 276, ly: 214 },
    ] },
    gelenke: { w: 300, h: 200, base: JOINT, marks: [] },
  };

  /* opts: keys (which marks to show, numbered 1..n in that order), names (map key->text to print),
     hi (key to highlight), cls */
  function render(id, opts) {
    opts = opts || {};
    const f = FIGS[id];
    const keys = opts.keys || f.marks.map(m => m.key);
    let marks = '';
    keys.forEach((k, i) => {
      const m = f.marks.find(mm => mm.key === k);
      if (!m) return;
      const n = opts.numbers ? opts.numbers[i] : i + 1;
      const hi = opts.hi === k ? ' hi' : '';
      marks += `<g class="mk${hi}" data-key="${k}" data-n="${n}">` +
        `<line x1="${m.x}" y1="${m.y}" x2="${m.lx}" y2="${m.ly}"/>` +
        `<circle class="dot" cx="${m.x}" cy="${m.y}" r="3"/>` +
        `<circle class="bub" cx="${m.lx}" cy="${m.ly}" r="12"/>` +
        `<text x="${m.lx}" y="${m.ly + 5}" text-anchor="middle">${n}</text></g>`;
    });
    return `<svg class="fig ${opts.cls || ''}" viewBox="0 0 ${f.w} ${f.h}" role="img" xmlns="http://www.w3.org/2000/svg">` +
      `<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#2f7de1"/></marker></defs>` +
      f.base + marks + `</svg>`;
  }

  window.FIGS = { render, list: FIGS };
})();
