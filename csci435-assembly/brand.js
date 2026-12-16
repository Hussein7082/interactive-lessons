// CSCI435 book branding: the author, the LIU logo and copyright line, in the top-right corner of every lesson's stage
// (under the question cards and the cover), and at the foot of the contents page. Load after ../lib/engine.js.
'use strict';
{
  const LOGO = new URL('liu-logo.png', document.currentScript.src).href;
  const BY = 'Prepared by Dr. Hussein Taleb';
  const SHORT = '© 2026 Lebanese International University';
  const FULL = '© 2026 Lebanese International University (LIU). All rights reserved.';
  const css = document.createElement('style');
  css.textContent = `
    .brand { position: absolute; top: 16px; right: 22px; display: flex; align-items: center; gap: 12px; pointer-events: none;
      opacity: .7; font: 500 15px/1.2 var(--ui); color: var(--dim); text-align: right; }
    .brand img { height: 60px; width: auto; display: block; }
    .brand-foot { margin: 40px auto 30px; padding: 0 16px; max-width: 1212px; display: flex; align-items: center; gap: 14px;
      color: var(--dim); font-size: 15px; }
    .brand-foot img { height: 56px; width: auto; }`;
  document.head.append(css);
  const logo = () => Object.assign(document.createElement('img'), { src: LOGO, alt: 'LIU logo', onerror() { this.remove(); } });
  const frame = document.getElementById('frame');
  if (frame) {   // a lesson: above the picture, below the cards, captions and cover
    const b = document.createElement('div');
    b.className = 'brand';
    const t = document.createElement('span');
    t.append(BY, document.createElement('br'), SHORT);
    b.append(t, logo());
    frame.insertBefore(b, document.getElementById('ui'));
  } else {       // the cover and contents page
    addEventListener('DOMContentLoaded', () => {
      const f = document.createElement('footer');
      f.className = 'brand-foot';
      const t = document.createElement('span');
      t.append(BY, document.createElement('br'), FULL);
      f.append(logo(), t);
      (document.getElementById('contents') || document.body).append(f);
      const cover = document.getElementById('cover');
      if (cover) { const p = Object.assign(document.createElement('p'), { className: 'meta' }); const l = logo(); l.style.cssText = 'height:84px;width:auto;display:block;margin:0 auto 12px'; p.append(l, BY, document.createElement('br'), FULL); cover.append(p); }
    });
  }
}
