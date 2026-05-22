window.addEventListener('DOMContentLoaded', () => pixelExit());

function makeStackDraggable(stack, closeId) {
    const closeBtn = document.getElementById(closeId);

    closeBtn.addEventListener('click', e => {
        e.stopPropagation();
        stack.querySelectorAll('.hire-card').forEach((c, idx) => {
            c.style.animationDelay = `${idx * 50}ms`;
            c.classList.add('hire-card--out');
        });
        setTimeout(() => stack.remove(), 600);
    });

    let dragging = false, dragX, dragY, sLeft, sTop;

    stack.addEventListener('mousedown', e => {
        if (e.target === closeBtn) return;
        dragging = true;
        dragX = e.clientX; dragY = e.clientY;
        const r = stack.getBoundingClientRect();
        sLeft = r.left; sTop = r.top;
        stack.style.transform = 'none';
        stack.style.left = sLeft + 'px';
        stack.style.top  = sTop  + 'px';
        stack.style.cursor = 'grabbing';
    });
    function clampStack(rawL, rawT) {
        const sr = document.querySelector('.computer-screen').getBoundingClientRect();
        const sw = stack.offsetWidth, sh = stack.offsetHeight;
        return [
            Math.max(sr.left, Math.min(sr.right  - sw, rawL)),
            Math.max(sr.top,  Math.min(sr.bottom - sh, rawT)),
        ];
    }
    document.addEventListener('mousemove', e => {
        if (!dragging) return;
        const [l, t] = clampStack(sLeft + e.clientX - dragX, sTop + e.clientY - dragY);
        stack.style.left = l + 'px';
        stack.style.top  = t + 'px';
    });
    document.addEventListener('mouseup', () => {
        dragging = false;
        stack.style.cursor = 'grab';
    });
    stack.addEventListener('touchstart', e => {
        const t = e.touches[0];
        dragging = true; dragX = t.clientX; dragY = t.clientY;
        const r = stack.getBoundingClientRect();
        sLeft = r.left; sTop = r.top;
        stack.style.transform = 'none';
        stack.style.left = sLeft + 'px';
        stack.style.top  = sTop  + 'px';
    }, { passive: true });
    document.addEventListener('touchmove', e => {
        if (!dragging) return;
        const tc = e.touches[0];
        const [l, t] = clampStack(sLeft + tc.clientX - dragX, sTop + tc.clientY - dragY);
        stack.style.left = l + 'px';
        stack.style.top  = t + 'px';
    }, { passive: true });
    document.addEventListener('touchend', () => { dragging = false; });
}

makeStackDraggable(document.getElementById('hire-stack'),   'hire-close');
makeStackDraggable(document.getElementById('hire-stack-2'), 'hire-close-2');
makeStackDraggable(document.getElementById('hire-stack-3'), 'hire-close-3');

const SCATTER = [
    [0.3, -0.9, 8],   [0.8, -0.3, -12], [-0.3, -1.1, 15],
    [-0.8, -0.4, -8], [0.5, -0.7, 20],  [-0.5, -0.8, -15],
    [0.9, -0.2, 10],  [-0.2, -1.0, -18],[0.6, -0.5, 12],
    [-0.7, -0.3, -10],[0.2, -0.8, 16],  [-0.4, -0.6, -20],
    [0.7, -1.2, 5],
];

function splitChars(el) {
    const nodes = [...el.childNodes];
    let afterBr = false;
    nodes.forEach(node => {
        if (node.nodeName === 'BR') { afterBr = true; return; }
        if (!afterBr || node.nodeType !== 3) return;
        const frag = document.createDocumentFragment();
        [...node.textContent].forEach(ch => {
            const s = document.createElement('span');
            s.textContent = ch === ' ' ? '\u00A0' : ch;
            frag.appendChild(s);
        });
        node.replaceWith(frag);
    });
}

function scatter(textEl) {
    textEl.querySelectorAll('span').forEach((s, i) => {
        const [x, y, r] = SCATTER[i % SCATTER.length];
        s.style.transform = `translate(${x}em, ${y}em) rotate(${r}deg)`;
    });
}

function gather(textEl) {
    textEl.querySelectorAll('span').forEach(s => s.style.transform = '');
}

document.querySelectorAll('.hire-card--front').forEach(card => {
    const textEl = card.querySelector('.hire-card-text');
    splitChars(textEl);
    card.addEventListener('mouseenter', () => scatter(textEl));
    card.addEventListener('mouseleave', () => gather(textEl));
});

document.getElementById('menu-dropdown').addEventListener('click', () => {
    pixelEnter(() => { window.location.href = '/landing page/landing.html'; });
});

function updateClock() {
    const now     = new Date();
    let   hours   = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm    = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    document.getElementById('clock').textContent = `${hours}:${minutes} ${ampm}`;
}
updateClock();
setInterval(updateClock, 1000);


document.querySelectorAll('a, button, #project-link, #project, #menu-dropdown').forEach(el => {
    el.addEventListener('mouseenter', () => isHovering = true);
    el.addEventListener('mouseleave', () => isHovering = false);
});

const clickSound = new Audio('../sound/click.mp3');
document.addEventListener('click', () => {
    clickSound.currentTime = 0;
    clickSound.play();
});

let topZ = 50;
function bringToFront(win) {
    topZ++;
    win.style.zIndex = topZ;
}

const archiveFolder = document.getElementById('archive-folder');
archiveFolder.addEventListener('click', () => pixelEnter(() => { window.location.href = '../archive/archive.html'; }));
archiveFolder.addEventListener('mouseenter', () => isHovering = true);
archiveFolder.addEventListener('mouseleave', () => isHovering = false);

const illusWindow    = document.getElementById('illus-window');
const illusTitlebar  = document.getElementById('illus-titlebar');
const illusClose     = document.getElementById('illus-close');
const illusFolder    = document.querySelector('.illustration-wrapper');
const illusResize    = illusWindow.querySelector('.illus-win-resize');

illusFolder.addEventListener('click', () => illusWindow.classList.add('open'));
illusFolder.addEventListener('mouseenter', () => isHovering = true);
illusFolder.addEventListener('mouseleave', () => isHovering = false);
illusClose.addEventListener('click', (e) => {
    e.stopPropagation();
    illusWindow.classList.remove('open');
    illusWindow.style.transform = '';
});

let illusDragging = false, illusDragX, illusDragY, illusWinX, illusWinY;
function illusStartDrag(cx, cy) {
    illusDragging = true; illusDragX = cx; illusDragY = cy;
    const r = illusWindow.getBoundingClientRect();
    const sr = illusWindow.offsetParent.getBoundingClientRect();
    illusWinX = r.left - sr.left; illusWinY = r.top - sr.top;
    illusWindow.style.transform = 'none';
    illusWindow.style.left = illusWinX + 'px';
    illusWindow.style.top  = illusWinY + 'px';
}
function illusMoveDrag(cx, cy) {
    if (!illusDragging) return;
    const par = illusWindow.offsetParent;
    const newX = Math.max(0, Math.min(par.offsetWidth  - illusWindow.offsetWidth,  illusWinX + cx - illusDragX));
    const newY = Math.max(0, Math.min(par.offsetHeight - illusWindow.offsetHeight, illusWinY + cy - illusDragY));
    illusWindow.style.left = newX + 'px';
    illusWindow.style.top  = newY + 'px';
}
illusWindow.addEventListener('mousedown', () => bringToFront(illusWindow));
illusTitlebar.addEventListener('mousedown',  e => illusStartDrag(e.clientX, e.clientY));
document.addEventListener('mousemove',       e => illusMoveDrag(e.clientX, e.clientY));
document.addEventListener('mouseup',         () => { illusDragging = false; });
illusTitlebar.addEventListener('touchstart', e => illusStartDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchmove',       e => illusMoveDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchend',        () => { illusDragging = false; });

let illusResizing = false, illusResX, illusResY, illusResW, illusResH;
function illusStartResize(cx, cy) {
    illusResizing = true; illusResX = cx; illusResY = cy;
    illusResW = illusWindow.offsetWidth; illusResH = illusWindow.offsetHeight;
}
function illusDoResize(cx, cy) {
    if (!illusResizing) return;
    illusWindow.style.width  = Math.max(220, illusResW + cx - illusResX) + 'px';
    illusWindow.style.height = Math.max(180, illusResH + cy - illusResY) + 'px';
}
illusResize.addEventListener('mousedown',  e => { e.stopPropagation(); illusStartResize(e.clientX, e.clientY); });
document.addEventListener('mousemove',     e => illusDoResize(e.clientX, e.clientY));
document.addEventListener('mouseup',       () => { illusResizing = false; });
illusResize.addEventListener('touchstart', e => { e.stopPropagation(); illusStartResize(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
document.addEventListener('touchmove',     e => illusDoResize(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchend',      () => { illusResizing = false; });

const infoWindow   = document.getElementById('info-window');
const infoTitlebar = document.getElementById('info-titlebar');
const infoClose    = document.getElementById('info-close');
const infoFolder   = document.getElementById('info-folder');
const infoResize   = infoWindow.querySelector('.info-win-resize');

infoFolder.addEventListener('click', () => { infoWindow.classList.add('open'); bringToFront(infoWindow); });
infoFolder.addEventListener('mouseenter', () => isHovering = true);
infoFolder.addEventListener('mouseleave', () => isHovering = false);
infoClose.addEventListener('click', e => {
    e.stopPropagation();
    infoWindow.classList.remove('open');
    infoWindow.style.transform = '';
});

let infoDragging = false, infoDragX, infoDragY, infoWinX, infoWinY;
function infoStartDrag(cx, cy) {
    infoDragging = true; infoDragX = cx; infoDragY = cy;
    const r = infoWindow.getBoundingClientRect(), sr = infoWindow.offsetParent.getBoundingClientRect();
    infoWinX = r.left - sr.left; infoWinY = r.top - sr.top;
    infoWindow.style.transform = 'none';
    infoWindow.style.left = infoWinX + 'px'; infoWindow.style.top = infoWinY + 'px';
}
function infoMoveDrag(cx, cy) {
    if (!infoDragging) return;
    const par = infoWindow.offsetParent;
    const newX = Math.max(0, Math.min(par.offsetWidth  - infoWindow.offsetWidth,  infoWinX + cx - infoDragX));
    const newY = Math.max(0, Math.min(par.offsetHeight - infoWindow.offsetHeight, infoWinY + cy - infoDragY));
    infoWindow.style.left = newX + 'px';
    infoWindow.style.top  = newY + 'px';
}
infoWindow.addEventListener('mousedown', () => bringToFront(infoWindow));
infoTitlebar.addEventListener('mousedown',  e => infoStartDrag(e.clientX, e.clientY));
document.addEventListener('mousemove',      e => infoMoveDrag(e.clientX, e.clientY));
document.addEventListener('mouseup',        () => { infoDragging = false; });
infoTitlebar.addEventListener('touchstart', e => infoStartDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchmove',      e => infoMoveDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchend',       () => { infoDragging = false; });

let infoResizing = false, infoResX, infoResY, infoResW, infoResH;
function infoStartResize(cx, cy) { infoResizing = true; infoResX = cx; infoResY = cy; infoResW = infoWindow.offsetWidth; infoResH = infoWindow.offsetHeight; }
function infoDoResize(cx, cy) {
    if (!infoResizing) return;
    infoWindow.style.width  = Math.max(260, infoResW + cx - infoResX) + 'px';
    infoWindow.style.height = Math.max(300, infoResH + cy - infoResY) + 'px';
}
infoResize.addEventListener('mousedown',  e => { e.stopPropagation(); infoStartResize(e.clientX, e.clientY); });
document.addEventListener('mousemove',    e => infoDoResize(e.clientX, e.clientY));
document.addEventListener('mouseup',      () => { infoResizing = false; });
infoResize.addEventListener('touchstart', e => { e.stopPropagation(); infoStartResize(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
document.addEventListener('touchmove',    e => infoDoResize(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchend',     () => { infoResizing = false; });

function illusNav(dir) {  }
['illus-prev','illus-prev-m'].forEach(id => document.getElementById(id).addEventListener('click', () => illusNav('prev')));
['illus-next','illus-next-m'].forEach(id => document.getElementById(id).addEventListener('click', () => illusNav('next')));

(function () {
    const win      = document.getElementById('photo');
    const titlebar = document.getElementById('photo-titlebar');
    const closeBtn = document.getElementById('photo-close');

    closeBtn.addEventListener('click', e => { e.stopPropagation(); win.style.display = 'none'; });

    let dragging = false, dragX, dragY, winL, winT;
    function startDrag(cx, cy) {
        dragging = true; dragX = cx; dragY = cy;
        const r = win.getBoundingClientRect(), sr = win.offsetParent.getBoundingClientRect();
        winL = r.left - sr.left; winT = r.top - sr.top;
        win.style.transform = 'none'; win.style.right = 'auto';
        win.style.left = winL + 'px'; win.style.top = winT + 'px';
        bringToFront(win);
    }
    function moveDrag(cx, cy) {
        if (!dragging) return;
        const par = win.offsetParent;
        win.style.left = Math.max(0, Math.min(par.offsetWidth  - win.offsetWidth,  winL + cx - dragX)) + 'px';
        win.style.top  = Math.max(0, Math.min(par.offsetHeight - win.offsetHeight, winT + cy - dragY)) + 'px';
    }
    titlebar.addEventListener('mousedown',  e => startDrag(e.clientX, e.clientY));
    document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup',    () => { dragging = false; });
    titlebar.addEventListener('touchstart', e => startDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    document.addEventListener('touchend',   () => { dragging = false; });

    win.addEventListener('mousedown', () => bringToFront(win));
})();

(function () {
    const el  = document.getElementById('notepad-text');
    const sig = document.getElementById('notepad-sig');
    const msg = "Welcome to my portfolio website! This is my first time coding so I hope you will enjoy the experience.";
    let i = 0;

    function tick() {
        const cur = el.querySelector('.notepad-cursor');
        if (i < msg.length) {
            cur.insertAdjacentText('beforebegin', msg[i++]);
            setTimeout(tick, 42);
        } else {
            cur.remove();
            setTimeout(() => sig.classList.add('active'), 300);
        }
    }

    setTimeout(tick, 900);
})();

(function () {
    const pad = document.getElementById('notepad');
    let dragging = false, dragX, dragY, padL, padT;

    function startDrag(cx, cy) {
        dragging = true;
        dragX = cx; dragY = cy;
        const r  = pad.getBoundingClientRect();
        const sr = pad.offsetParent.getBoundingClientRect();
        padL = r.left - sr.left;
        padT = r.top  - sr.top;
        pad.style.transform = 'none';
        pad.style.left = padL + 'px';
        pad.style.top  = padT + 'px';
    }
    function moveDrag(cx, cy) {
        if (!dragging) return;
        const par = pad.offsetParent;
        const newX = Math.max(0, Math.min(par.offsetWidth  - pad.offsetWidth,  padL + cx - dragX));
        const newY = Math.max(0, Math.min(par.offsetHeight - pad.offsetHeight, padT + cy - dragY));
        pad.style.left = newX + 'px';
        pad.style.top  = newY + 'px';
    }

    pad.addEventListener('mousedown',  e => startDrag(e.clientX, e.clientY));
    document.addEventListener('mousemove',  e => moveDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup',    () => { dragging = false; });
    pad.addEventListener('touchstart', e => startDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    document.addEventListener('touchmove',  e => { if (dragging) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    document.addEventListener('touchend',   () => { dragging = false; });
})();

(function () {
    const player    = document.getElementById('media-player');
    const pause1    = document.getElementById('mp-pause-1');
    const pause2    = document.getElementById('mp-pause-2');
    const playTri   = document.getElementById('mp-play-tri');
    const progFill  = document.getElementById('mp-fill');
    const timeText  = document.getElementById('mp-time-text');
    const btnPlay   = document.getElementById('mp-btn-play');
    const btnPrev   = document.getElementById('mp-btn-prev');
    const btnNext   = document.getElementById('mp-btn-next');
    const btnShuffle= document.getElementById('mp-btn-shuffle');
    const btnRepeat = document.getElementById('mp-btn-repeat');
    const btnProgress = document.getElementById('mp-btn-progress');
    const btnClose  = document.getElementById('mp-close');

    const TOTAL    = 187;   // 3:07 in seconds
    const BAR_W    = 283;   // SVG units for full bar
    const BAR_X    = 28;    // SVG x start of bar
    let playing = false, elapsed = 0, timer = null, shuffled = false, repeat = false;

    function fmt(s) {
        return String(Math.floor(s / 60)).padStart(2,'0') + ':' + String(Math.floor(s % 60)).padStart(2,'0');
    }
    function updateUI() {
        progFill.setAttribute('width', (elapsed / TOTAL) * BAR_W);
        timeText.querySelector('tspan').textContent = fmt(elapsed) + ' / ' + fmt(TOTAL);
    }
    function flash(btn) {
        btn.setAttribute('fill', 'rgba(0,0,0,0.18)');
        setTimeout(() => btn.setAttribute('fill', 'transparent'), 180);
    }
    function startTimer() {
        clearInterval(timer);
        timer = setInterval(() => {
            elapsed++;
            if (elapsed >= TOTAL) {
                elapsed = repeat ? 0 : TOTAL;
                if (!repeat) { playing = false; pause1.style.display = ''; pause2.style.display = ''; playTri.style.display = 'none'; clearInterval(timer); }
            }
            updateUI();
        }, 1000);
    }

    btnPlay.addEventListener('click', () => {
        playing = !playing;
        flash(btnPlay);
        if (playing) {
            pause1.style.display = ''; pause2.style.display = '';
            playTri.style.display = 'none';
            startTimer();
        } else {
            pause1.style.display = 'none'; pause2.style.display = 'none';
            playTri.style.display = '';
            clearInterval(timer);
        }
    });

    btnPrev.addEventListener('click', () => {
        flash(btnPrev);
        elapsed = Math.max(0, elapsed - 10);
        updateUI();
    });
    btnNext.addEventListener('click', () => {
        flash(btnNext);
        elapsed = Math.min(TOTAL, elapsed + 10);
        updateUI();
    });
    btnShuffle.addEventListener('click', () => {
        shuffled = !shuffled;
        flash(btnShuffle);
        btnShuffle.setAttribute('fill', shuffled ? 'rgba(0,0,0,0.12)' : 'transparent');
    });
    btnRepeat.addEventListener('click', () => {
        repeat = !repeat;
        flash(btnRepeat);
        btnRepeat.setAttribute('fill', repeat ? 'rgba(0,0,0,0.12)' : 'transparent');
    });
    btnProgress.addEventListener('click', e => {
        const rect = btnProgress.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / rect.width;
        elapsed = Math.round(ratio * TOTAL);
        updateUI();
    });

    btnClose.addEventListener('click', () => {
        clearInterval(timer);
        player.style.display = 'none';
    });

    let dragging = false, dragX, dragY, mpL, mpT;
    const btnIds = ['mp-btn-shuffle','mp-btn-prev','mp-btn-play','mp-btn-next','mp-btn-repeat','mp-btn-progress','mp-close'];
    function isBtn(t) { return btnIds.includes(t.id); }
    function mpStart(cx, cy) {
        dragging = true; dragX = cx; dragY = cy;
        const r = player.getBoundingClientRect(), sr = player.offsetParent.getBoundingClientRect();
        mpL = r.left - sr.left; mpT = r.top - sr.top;
        player.style.transform = 'none'; player.style.bottom = 'auto';
        player.style.left = mpL + 'px'; player.style.top = mpT + 'px';
    }
    function mpMove(cx, cy) {
        if (!dragging) return;
        const par = player.offsetParent;
        player.style.left = Math.max(0, Math.min(par.offsetWidth  - player.offsetWidth,  mpL + cx - dragX)) + 'px';
        player.style.top  = Math.max(0, Math.min(par.offsetHeight - player.offsetHeight, mpT + cy - dragY)) + 'px';
    }
    player.addEventListener('mousedown',  e => { if (isBtn(e.target)) return; mpStart(e.clientX, e.clientY); });
    document.addEventListener('mousemove', e => mpMove(e.clientX, e.clientY));
    document.addEventListener('mouseup',   () => { dragging = false; });
    player.addEventListener('touchstart',  e => { if (isBtn(e.target)) return; const t = e.touches[0]; mpStart(t.clientX, t.clientY); }, { passive: true });
    document.addEventListener('touchmove', e => { if (dragging) mpMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    document.addEventListener('touchend',  () => { dragging = false; });

    pause1.style.display = 'none'; pause2.style.display = 'none';
    playTri.style.display = '';
    updateUI();
})();

document.getElementById('project-link').addEventListener('click', (e) => {
    e.preventDefault();
    const dest = e.currentTarget.href;
    clickSound.currentTime = 0;
    clickSound.play();
    clickSound.addEventListener('ended', () => { window.location.href = dest; }, { once: true });
});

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
  sq.classList.add('vector-point');
  const size = isHovering ? Math.random() * 28 + 16 : Math.random() * 8 + 4;
  sq.style.width      = size + 'px';
  sq.style.height     = size + 'px';
  sq.style.left       = e.clientX + 'px';
  sq.style.top        = e.clientY + 'px';
  sq.style.background = PIXEL_COLORS[Math.floor(Math.random() * PIXEL_COLORS.length)];
  particleLayer.appendChild(sq);
  setTimeout(() => { sq.style.opacity = '0'; }, 200);
  sq.addEventListener('transitionend', () => sq.remove());
});
document.querySelectorAll('a, button, .archive-card, .illustration-wrapper, .archive-wrapper, .info-wrapper').forEach(el => {
  el.addEventListener('mouseenter', () => { isHovering = true; });
  el.addEventListener('mouseleave', () => { isHovering = false; });
});
