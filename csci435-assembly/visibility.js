// Lesson visibility, set by the instructor (the page's owner) and shared with every viewer through the artifact's
// database: one document, settings/lessons = { hidden: [chapter numbers] }, which only the owner may write.
// Contents page: the owner gets an "Instructor" panel of switches; students do not see hidden lessons.
// Lesson page: a student who opens a hidden lesson gets a "not available yet" notice instead of the lesson.
// Opened from disk (no claude.ai runtime), nothing is hidden.
'use strict';
(() => {
  const DOC = 'settings/lessons';
  const lesson = () => !!document.getElementById('frame');
  let hidden = new Set(), owner = false, db = null, ready = false, saving = false, note = '';

  const css = document.createElement('style');
  css.textContent = `
    body.vis-wait #units .ch, body.vis-wait #resume { visibility: hidden; }
    .ch { position: relative; }
    .ch.vis-off { opacity: .55; border-style: dashed; }
    .ch .vis-badge { position: absolute; bottom: 12px; inset-inline-end: 12px; font-size: 13px; font-weight: 600; color: var(--task); }
    .instructor { max-width: 1212px; margin: 28px auto 0; padding: 0 16px; }
    .instructor > div { padding: 18px 20px; border-radius: 16px; background: var(--panel); border: 1.5px dashed var(--task); }
    .instructor h2 { margin: 0 0 4px; font: 600 18px var(--ui); color: var(--task); }
    .instructor p { margin: 0 0 12px; color: var(--dim); font-size: 15px; }
    .instructor ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .instructor li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
    .instructor li span { flex: 1 1 220px; min-width: 0; }
    .instructor button { min-width: 0; flex: none; min-height: 40px; padding: 6px 16px; border-radius: 999px; font: 600 15px var(--ui); cursor: pointer;
      border: 1.5px solid var(--good); background: transparent; color: var(--good); }
    .instructor button[aria-pressed="false"] { border-color: var(--task); color: var(--task); }
    .instructor button:disabled { opacity: .5; cursor: default; }
    .instructor .msg { margin: 10px 0 0; color: var(--task); }
    .vis-block { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; background: var(--page, #0f1613); color: var(--chalk, #ece8dc);
      font: 500 20px/1.5 var(--ui, sans-serif); text-align: center; padding: 24px; }
    .vis-block h1 { font: 500 36px/1.2 "Iowan Old Style", Palatino, Georgia, serif; margin: 0 0 10px; }
    .vis-block a { display: inline-block; margin-top: 18px; padding: 10px 26px; border-radius: 999px; background: var(--chalk, #ece8dc); color: var(--board, #1d2b27);
      font-weight: 600; text-decoration: none; }
    .vis-flag { position: absolute; top: 16px; left: 22px; padding: 4px 12px; border-radius: 999px; border: 1.5px dashed var(--task); color: var(--task);
      font: 600 15px var(--ui); pointer-events: none; }`;
  document.head.append(css);

  function save(n, show) {
    if (!db || saving) return;
    const next = new Set(hidden);
    if (show) next.delete(n); else next.add(n);
    saving = true; note = ''; apply();
    Promise.resolve(db.doc(DOC).set({ hidden: [...next].sort((a, b) => a - b) }))
      .then(() => { hidden = next; }, () => { note = 'Could not save. Check your connection and try again.'; })
      .finally(() => { saving = false; apply(); });
  }

  function contents() {
    const cards = [...document.querySelectorAll('#units a.ch[id^="ch"]')];
    for (const a of cards) {
      const n = +a.id.slice(2), off = hidden.has(n);
      a.classList.toggle('vis-off', off && owner);
      a.hidden = off && !owner;
      let b = a.querySelector('.vis-badge');
      if (off && owner && !b) { b = document.createElement('span'); b.className = 'vis-badge'; b.textContent = 'Hidden from students'; a.append(b); }
      if (!(off && owner)) b?.remove();
    }
    for (const u of document.querySelectorAll('#units .unit')) u.hidden = !owner && ![...u.querySelectorAll('a.ch')].some(a => !a.hidden);
    const r = document.getElementById('resume');
    if (r && !owner && hidden.has(+(r.getAttribute('href') || '').replace(/\D/g, ''))) r.hidden = true;
    let panel = document.getElementById('instructor');
    let open = document.getElementById('instructorOpen');
    if (!owner) { panel?.remove(); open?.remove(); return; }
    if (!open) {   // on the cover: a way in that only the instructor sees
      open = Object.assign(document.createElement('a'), { id: 'instructorOpen', className: 'btn quiet', href: '#instructor', textContent: 'Instructor settings' });
      document.querySelector('#cover .acts')?.append(open);
    }
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'instructor'; panel.className = 'instructor';
      panel.innerHTML = '<div><h2>Instructor: lesson visibility</h2><p>Only you see this panel. Hidden lessons disappear from your students’ list, and their links show “not available yet”.</p><ul></ul><p class="msg" role="status"></p></div>';
      document.getElementById('units')?.before(panel);
    }
    const ul = panel.querySelector('ul');
    ul.replaceChildren(...cards.map(a => {
      const n = +a.id.slice(2), on = !hidden.has(n), li = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = `${a.querySelector('b')?.textContent || n}  ${a.querySelector('span')?.textContent || ''}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? 'Visible to students' : 'Hidden from students';
      btn.disabled = saving;
      btn.onclick = () => save(n, !on);
      li.append(label, btn);
      return li;
    }));
    panel.querySelector('.msg').textContent = note;
  }

  function lessonPage() {
    const n = typeof CHAPTER === 'object' ? CHAPTER.number : null, off = hidden.has(n);
    document.querySelector('.vis-flag')?.remove();
    if (off && owner) {
      const f = document.createElement('div');
      f.className = 'vis-flag'; f.textContent = 'Hidden from students';
      document.getElementById('frame').insertBefore(f, document.getElementById('ui'));
    }
    if (off && !owner && !document.querySelector('.vis-block')) {
      try { setPlaying(false); } catch {}
      const b = document.createElement('div');
      b.className = 'vis-block';
      b.innerHTML = '<div><h1>This lesson is not available yet</h1><p>Your instructor will open it soon.</p><a href="../">All lessons</a></div>';
      document.body.append(b);
    }
    if (!off) document.querySelector('.vis-block')?.remove();
  }

  function apply() {
    if (!ready) return;
    document.body.classList.remove('vis-wait');
    if (lesson()) lessonPage(); else contents();
  }

  if (!lesson()) addEventListener('DOMContentLoaded', () => {
    if (!window.claude?.use) return;            // opened from disk: everything shows
    document.body.classList.add('vis-wait');
    setTimeout(() => { if (!ready) { ready = true; apply(); } }, 6000);   // no answer: show what we have
  });
  if (!window.claude?.use) return;
  (async () => {
    try {
      const user = await window.claude.use('user');
      owner = !!((await user?.isOwner()) ?? false);
    } catch { owner = false; }
    try { db = await window.claude.use('db'); } catch { db = null; }
    if (!db) { ready = true; apply(); return; }
    const ok = snap => {
      const h = snap?.exists ? snap.data()?.hidden : null;
      if (!saving) hidden = new Set(Array.isArray(h) ? h.filter(Number.isInteger) : []);
      ready = true;
      if (document.readyState === 'loading') addEventListener('DOMContentLoaded', apply); else apply();
    };
    try { db.doc(DOC).onSnapshot(ok, () => { ready = true; apply(); }); }
    catch { ready = true; apply(); }
  })();
})();
