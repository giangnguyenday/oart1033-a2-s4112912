window.addEventListener('DOMContentLoaded', () => {
  pixelExit();

  // Randomly scatter bangden popups within the screen
  const screen = document.querySelector('.computerscreen');
  const popups = document.querySelectorAll('.bangden, .bangden3');

  function scatterPopups() {
    const sw = screen.offsetWidth;
    const sh = screen.offsetHeight;
    popups.forEach(el => {
      const maxX = Math.max(0, sw - el.offsetWidth  - 20);
      const maxY = Math.max(0, sh - el.offsetHeight - 20);
      el.style.left      = (20 + Math.random() * maxX) + 'px';
      el.style.top       = (20 + Math.random() * maxY) + 'px';
      el.style.bottom    = 'auto';
      el.style.transform = 'none';
    });
  }

  // Wait a tick for elements to render and get dimensions
  setTimeout(scatterPopups, 50);
  window.addEventListener('resize', scatterPopups);
});

const clickSound = new Audio('../sound/click.mp3');
document.addEventListener('click', () => { clickSound.currentTime = 0; clickSound.play(); });

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  document.getElementById('clock').textContent = h + ':' + m + ' ' + ampm;
}
updateClock();
setInterval(updateClock, 1000);

const particleLayer = document.createElement('div');
particleLayer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden;';
document.body.appendChild(particleLayer);
const PIXEL_COLORS = [
  '#FF69B4','#FF1493','#FF6347','#FFA500','#FFD700','#FFFF00',
  '#ADFF2F','#00FF00','#00FFAA','#00FFFF','#00BFFF','#1E90FF',
  '#7B68EE','#FF00FF','#FF007F','#FFFFFF','#FF4500','#98FF98'
];

let isHovering = false;

document.addEventListener('mousemove', e => {
  const sq = document.createElement('div');
  sq.classList.add('vectorpoint');
  const size = isHovering ? Math.random() * 28 + 16 : Math.random() * 8 + 4;
  sq.style.width  = size + 'px';
  sq.style.height = size + 'px';
  sq.style.left   = e.clientX + 'px';
  sq.style.top    = e.clientY + 'px';
  sq.style.background = PIXEL_COLORS[Math.floor(Math.random() * PIXEL_COLORS.length)];
  particleLayer.appendChild(sq);

  setTimeout(() => { sq.style.opacity = '0'; }, 200);
  sq.addEventListener('transitionend', () => sq.remove());
});

document.querySelectorAll('a, button, .icon').forEach(el => {
  el.addEventListener('mouseenter', () => { isHovering = true; });
  el.addEventListener('mouseleave', () => { isHovering = false; });
});

(function () {
  const pad       = document.getElementById('notepad');
  const textEl    = pad.querySelector('.notepadtext');
  const fullText  = textEl.textContent.trim();
  let   typeTimer = null;

  function typeWrite() {
    textEl.textContent = '';
    let i = 0;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      textEl.textContent += fullText[i++];
      if (i >= fullText.length) clearInterval(typeTimer);
    }, 35);
  }

  // Auto-show and type on load
  pad.style.display = 'block';
  setTimeout(typeWrite, 600);

  const printBtn = document.getElementById('print-icon');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (pad.style.display === 'block') {
        pad.style.display = 'none';
        clearInterval(typeTimer);
      } else {
        pad.style.display = 'block';
        typeWrite();
      }
    });
  }

  let dragging = false, startX, startY, padL, padT;

  function startDrag(cx, cy) {
    dragging = true;
    startX = cx; startY = cy;
    const r = pad.getBoundingClientRect();
    const sr = pad.offsetParent.getBoundingClientRect();
    padL = r.left - sr.left;
    padT = r.top - sr.top;
    pad.style.right = 'auto';
    pad.style.left = padL + 'px';
    pad.style.top  = padT + 'px';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = pad.offsetParent;
    pad.style.left = Math.max(0, Math.min(par.offsetWidth  - pad.offsetWidth,  padL + cx - startX)) + 'px';
    pad.style.top  = Math.max(0, Math.min(par.offsetHeight - pad.offsetHeight, padT + cy - startY)) + 'px';
  }

  pad.addEventListener('mousedown',  e => startDrag(e.clientX, e.clientY));
  document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',    () => { dragging = false; });
  pad.addEventListener('touchstart', e => startDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend',   () => { dragging = false; });
})();

(function () {
  const note = document.getElementById('bangnote');
  const closeBtn = document.getElementById('bangnote-close');
  if (!note) return;

  closeBtn.addEventListener('click', e => { e.stopPropagation(); note.style.display = 'none'; });

  let dragging = false, startX, startY, noteL, noteT;

  function startDrag(cx, cy) {
    dragging = true; startX = cx; startY = cy;
    const r = note.getBoundingClientRect();
    const sr = note.offsetParent.getBoundingClientRect();
    noteL = r.left - sr.left; noteT = r.top - sr.top;
    note.style.right = 'auto';
    note.style.left = noteL + 'px'; note.style.top = noteT + 'px';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = note.offsetParent;
    note.style.left = Math.max(0, Math.min(par.offsetWidth  - note.offsetWidth,  noteL + cx - startX)) + 'px';
    note.style.top  = Math.max(0, Math.min(par.offsetHeight - note.offsetHeight, noteT + cy - startY)) + 'px';
  }

  note.addEventListener('mousedown',  e => { if (e.target === closeBtn) return; startDrag(e.clientX, e.clientY); });
  document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',    () => { dragging = false; });
  note.addEventListener('touchstart', e => { if (e.target === closeBtn) return; startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend',   () => { dragging = false; });
})();

(function () {
  const win = document.getElementById('bangden');
  const closeBtn = document.getElementById('bangden-close');
  if (!win) return;

  closeBtn.addEventListener('click', e => { e.stopPropagation(); win.style.display = 'none'; });

  let dragging = false, startX, startY, winL, winT;

  function startDrag(cx, cy) {
    dragging = true; startX = cx; startY = cy;
    const r = win.getBoundingClientRect();
    const sr = win.offsetParent.getBoundingClientRect();
    winL = r.left - sr.left; winT = r.top - sr.top;
    win.style.left = winL + 'px'; win.style.top = winT + 'px';
    win.style.bottom = 'auto'; win.style.transform = 'none';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = win.offsetParent;
    win.style.left = Math.max(0, Math.min(par.offsetWidth  - win.offsetWidth,  winL + cx - startX)) + 'px';
    win.style.top  = Math.max(0, Math.min(par.offsetHeight - win.offsetHeight, winT + cy - startY)) + 'px';
  }

  win.addEventListener('mousedown',  e => { if (e.target === closeBtn) return; startDrag(e.clientX, e.clientY); });
  document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',    () => { dragging = false; });
  win.addEventListener('touchstart', e => { if (e.target === closeBtn) return; startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend',   () => { dragging = false; });
})();

(function () {
  const el = document.getElementById('bangnote2');
  if (!el) return;
  let dragging = false, startX, startY, elL, elT;
  function startDrag(cx, cy) {
    dragging = true; startX = cx; startY = cy;
    const r = el.getBoundingClientRect();
    const sr = el.offsetParent.getBoundingClientRect();
    elL = r.left - sr.left; elT = r.top - sr.top;
    el.style.left = elL + 'px'; el.style.top = elT + 'px';
    el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.transform = 'none';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = el.offsetParent;
    el.style.left = Math.max(0, Math.min(par.offsetWidth  - el.offsetWidth,  elL + cx - startX)) + 'px';
    el.style.top  = Math.max(0, Math.min(par.offsetHeight - el.offsetHeight, elT + cy - startY)) + 'px';
  }
  el.addEventListener('mousedown',  e => startDrag(e.clientX, e.clientY));
  document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',    () => { dragging = false; });
  el.addEventListener('touchstart', e => startDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend',   () => { dragging = false; });
})();

(function () {
  const el = document.querySelector('#bangnote2 p');
  if (!el) return;
  const finalText = el.textContent;
  const chars = '!<>-_\\/[]{}=+*^?#@$%&ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  function scramble() {
    let frame = 0;
    const total = 180;
    function tick() {
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        if (finalText[i] === '\n' || finalText[i] === ' ') {
          out += finalText[i];
        } else if (frame / total > i / finalText.length) {
          out += finalText[i];
        } else {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      el.textContent = out;
      frame++;
      if (frame <= total) requestAnimationFrame(tick);
      else el.textContent = finalText;
    }
    requestAnimationFrame(tick);
  }

  setTimeout(scramble, 800);
  el.closest('.bangnote2').addEventListener('mouseenter', scramble);
})();

setInterval(() => {
  const bd = document.getElementById('bangden');
  if (!bd) return;
  bd.style.display = 'block';

  const saved = bd.style.transform;
  const base = (saved && saved !== 'none') ? saved.replace(/\s*scale\([^)]*\)/g, '') : '';
  const steps = [1, 1.18, 0.92, 1.1, 0.97, 1];
  let i = 0;
  const t = setInterval(() => {
    if (i >= steps.length) { clearInterval(t); bd.style.transform = saved || ''; return; }
    bd.style.transform = base ? base + ' scale(' + steps[i] + ')' : 'scale(' + steps[i] + ')';
    i++;
  }, 70);
}, 4000);

(function () {
  const el = document.getElementById('mo1');
  if (!el) return;
  let dragging = false, startX, startY, elL, elT;
  function startDrag(cx, cy) {
    dragging = true; startX = cx; startY = cy;
    const r = el.getBoundingClientRect();
    const sr = el.offsetParent.getBoundingClientRect();
    elL = r.left - sr.left; elT = r.top - sr.top;
    el.style.left = elL + 'px'; el.style.top = elT + 'px';
    el.style.right = 'auto';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = el.offsetParent;
    el.style.left = Math.max(0, Math.min(par.offsetWidth  - el.offsetWidth,  elL + cx - startX)) + 'px';
    el.style.top  = Math.max(0, Math.min(par.offsetHeight - el.offsetHeight, elT + cy - startY)) + 'px';
  }
  el.addEventListener('mousedown',  e => startDrag(e.clientX, e.clientY));
  document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',    () => { dragging = false; });
  el.addEventListener('touchstart', e => startDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend',   () => { dragging = false; });
})();

(function () {
  const win = document.getElementById('bangden3');
  const closeBtn = win ? win.querySelector('.bangden3-close, .bangden3close') : null;
  if (!win || !closeBtn) return;

  closeBtn.addEventListener('click', e => { e.stopPropagation(); win.style.display = 'none'; });

  let dragging = false, startX, startY, winL, winT;
  function startDrag(cx, cy) {
    dragging = true; startX = cx; startY = cy;
    const r = win.getBoundingClientRect();
    const sr = win.offsetParent.getBoundingClientRect();
    winL = r.left - sr.left; winT = r.top - sr.top;
    win.style.left = winL + 'px'; win.style.top = winT + 'px';
    win.style.bottom = 'auto'; win.style.transform = 'none';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = win.offsetParent;
    win.style.left = Math.max(0, Math.min(par.offsetWidth  - win.offsetWidth,  winL + cx - startX)) + 'px';
    win.style.top  = Math.max(0, Math.min(par.offsetHeight - win.offsetHeight, winT + cy - startY)) + 'px';
  }
  win.addEventListener('mousedown',  e => { if (e.target === closeBtn) return; startDrag(e.clientX, e.clientY); });
  document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup',    () => { dragging = false; });
  win.addEventListener('touchstart', e => { if (e.target === closeBtn) return; startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend',   () => { dragging = false; });
})();

setInterval(() => {
  const bd3 = document.getElementById('bangden3');
  if (!bd3) return;
  bd3.style.display = 'block';
  const hasMoved3 = bd3.style.left !== '';
  const base3 = hasMoved3 ? '' : 'translateX(-50%)';
  const steps3 = [1, 1.18, 0.92, 1.1, 0.97, 1];
  let i3 = 0;
  const t3 = setInterval(() => {
    if (i3 >= steps3.length) { clearInterval(t3); bd3.style.transform = hasMoved3 ? 'none' : 'translateX(-50%)'; return; }
    bd3.style.transform = base3 ? base3 + ' scale(' + steps3[i3] + ')' : 'scale(' + steps3[i3] + ')';
    i3++;
  }, 70);
}, 4000);

(function () {
  const win = document.getElementById('illutab');
  const closeBtn = document.getElementById('illuclose');
  const openBtn = document.getElementById('illusicon');
  if (!win) return;

  const splash = document.getElementById('illussplash');
  const feed   = document.getElementById('illusfeed');

  function openTab() {
    win.style.display = 'flex';
    if (splash) splash.style.display = 'flex';
    if (feed)   feed.style.display   = 'none';
    setTimeout(() => {
      if (splash) splash.style.display = 'none';
      if (feed)   feed.style.display   = 'block';
    }, 1800);
  }

  openBtn.addEventListener('click', () => {
    if (win.style.display === 'flex') { win.style.display = 'none'; return; }
    openTab();
  });
  closeBtn.addEventListener('click', e => { e.stopPropagation(); win.style.display = 'none'; });

  let dragging = false, startX, startY, winL, winT;
  function startDrag(cx, cy) {
    dragging = true; startX = cx; startY = cy;
    const r = win.getBoundingClientRect();
    const sr = win.offsetParent.getBoundingClientRect();
    winL = r.left - sr.left; winT = r.top - sr.top;
    win.style.left = winL + 'px'; win.style.top = winT + 'px';
    win.style.transform = 'none';
  }
  function moveDrag(cx, cy) {
    if (!dragging) return;
    const par = win.offsetParent;
    win.style.left = Math.max(0, Math.min(par.offsetWidth  - win.offsetWidth,  winL + cx - startX)) + 'px';
    win.style.top  = Math.max(0, Math.min(par.offsetHeight - win.offsetHeight, winT + cy - startY)) + 'px';
  }
  win.addEventListener('mousedown', e => { if (e.target === closeBtn) return; startDrag(e.clientX, e.clientY); });
  document.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup', () => { dragging = false; });
  win.addEventListener('touchstart', e => { if (e.target === closeBtn) return; startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchmove', e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchend', () => { dragging = false; });
})();

['bangden4','bangden5','bangden6'].forEach(function(id) {
  (function () {
    const win = document.getElementById(id);
    const closeBtn = document.getElementById(id + '-close');
    if (!win || !closeBtn) return;

    closeBtn.addEventListener('click', e => { e.stopPropagation(); win.style.display = 'none'; });

    let dragging = false, startX, startY, winL, winT;
    function startDrag(cx, cy) {
      dragging = true; startX = cx; startY = cy;
      const r = win.getBoundingClientRect();
      const sr = win.offsetParent.getBoundingClientRect();
      winL = r.left - sr.left; winT = r.top - sr.top;
      win.style.left = winL + 'px'; win.style.top = winT + 'px';
      win.style.bottom = 'auto'; win.style.transform = 'none';
    }
    function moveDrag(cx, cy) {
      if (!dragging) return;
      const par = win.offsetParent;
      win.style.left = Math.max(0, Math.min(par.offsetWidth  - win.offsetWidth,  winL + cx - startX)) + 'px';
      win.style.top  = Math.max(0, Math.min(par.offsetHeight - win.offsetHeight, winT + cy - startY)) + 'px';
    }
    win.addEventListener('mousedown',  e => { if (e.target === closeBtn) return; startDrag(e.clientX, e.clientY); });
    document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup',    () => { dragging = false; });
    win.addEventListener('touchstart', e => { if (e.target === closeBtn) return; startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    document.addEventListener('touchend',   () => { dragging = false; });

    setInterval(() => {
      win.style.display = 'block';
      const saved = win.style.transform;
      const hasMoved = win.style.left !== '';
      const base = hasMoved ? '' : 'translateX(-50%)';
      const steps = [1, 1.18, 0.92, 1.1, 0.97, 1];
      let i = 0;
      const t = setInterval(() => {
        if (i >= steps.length) { clearInterval(t); win.style.transform = hasMoved ? 'none' : 'translateX(-50%)'; return; }
        win.style.transform = base ? base + ' scale(' + steps[i] + ')' : 'scale(' + steps[i] + ')';
        i++;
      }, 70);
    }, 4000);
  })();
});
