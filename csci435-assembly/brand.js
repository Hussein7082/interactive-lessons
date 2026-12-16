// CSCI435 book branding: the author and copyright line, in the top-right corner of every lesson's stage
// (under the question cards and the cover), and at the foot of the contents page. Load after ../lib/engine.js.
'use strict';
{
  const BY = 'Prepared by Dr. Hussein Taleb';
  const SHORT = '© 2026 Lebanese International University';
  const FULL = '© 2026 Lebanese International University (LIU). All rights reserved.';
  const css = document.createElement('style');
  css.textContent = `
    .brand { position: absolute; top: 16px; right: 22px; display: flex; align-items: center; gap: 12px; pointer-events: none;
      opacity: .7; font: 500 15px/1.2 var(--ui); color: var(--dim); text-align: right; }
    .brand-foot { margin: 40px auto 30px; padding: 0 16px; max-width: 1212px; display: flex; align-items: center; gap: 14px;
      color: var(--dim); font-size: 15px; }`;
  document.head.append(css);
  const frame = document.getElementById('frame');
  if (frame) {   // a lesson: above the picture, below the cards, captions and cover
    const b = document.createElement('div');
    b.className = 'brand';
    const t = document.createElement('span');
    t.append(BY, document.createElement('br'), SHORT);
    b.append(t);
    frame.insertBefore(b, document.getElementById('ui'));
  } else {       // the cover and contents page
    addEventListener('DOMContentLoaded', () => {
      const f = document.createElement('footer');
      f.className = 'brand-foot';
      const t = document.createElement('span');
      t.append(BY, document.createElement('br'), FULL);
      f.append(t);
      (document.getElementById('contents') || document.body).append(f);
      const cover = document.getElementById('cover');
      if (cover) { const p = Object.assign(document.createElement('p'), { className: 'meta' }); p.append(BY, document.createElement('br'), FULL); cover.append(p); }
    });
  }
}
