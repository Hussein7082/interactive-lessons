// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
// A sketch may add one looping motion after it is drawn: give an element a class that lib/units.css animates (swap-a,
// hop, orbit, ride, spin, tilt, breathe, ...), or add your own .seen .unit-art .NAME rule and keyframes in a <style> in index.html.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // Assembly language: a 32-bit register split into AH | AL, a flag bit that blinks.
    reset(P('M230 70H570V120H230Z') + P('M400 70V120', 'a') + P('M485 70V120', 'a') +
      Tx(442, 104, 'AH', 22, '', 'middle') + Tx(527, 104, 'AL', 22, '', 'middle') + Tx(230, 52, 'EAX', 22) +
      P('M500 140H540V170H500Z', 'a') + `<text class="t" style="--k:${k++}" x="520" y="164" font-size="22" text-anchor="middle">1</text>` + Tx(490, 162, 'ZF', 18, 'a', 'end')),
    // Arithmetic: a column addition with a carry out, and DX:AX holding a product.
    reset(Tx(330, 50, '1', 22, 'a', 'end') + Tx(470, 50, '1111 1111', 24, '', 'end') + Tx(470, 82, '+ 0000 0001', 24, '', 'end') +
      P('M330 92H480', 'a') + Tx(470, 122, '0000 0000', 24, '', 'end') + Tx(340, 122, '1', 24, 'a', 'end') +
      P('M500 60H560V95H500Z') + Tx(530, 84, 'DX', 18, '', 'middle') + P('M560 60H590V95H560Z', 'a') + Tx(575, 84, 'AX', 14, 'a', 'middle') +
      Tx(540, 150, 'CF = 1', 20, 'a', 'middle')),
  ];
})();
