window.addEventListener('DOMContentLoaded', () => pixelExit());

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    document.getElementById('clock').textContent = `${hours}:${minutes} ${ampm}`;
}
updateClock();
setInterval(updateClock, 1000);

let currentPage = 0;
let enterDir    = 'right';

const projectImg    = document.getElementById('projectimg');
const noImage       = document.getElementById('noimage');
const pageCounter   = document.getElementById('pagecounter');
const heartIcon     = document.getElementById('hearticon');
const heartPath     = document.getElementById('heartpath');
const heartBg       = document.getElementById('heartbg');
const projectVideo  = document.getElementById('projectvideo');
const prevBtn       = document.getElementById('prevbtn');
const nextBtn       = document.getElementById('nextbtn');
const prevProjectBtn = document.getElementById('prevprojectbtn');
const nextProjectBtn = document.getElementById('nextprojectbtn');

function render() {
    const total    = projectImages.length + (projectYoutube ? 1 : 0) || 1;
    const imgIndex = projectYoutube ? currentPage - 1 : currentPage;

    if (projectYoutube && currentPage === 0) {
        projectImg.style.display   = 'none';
        noImage.style.display      = 'none';
        projectVideo.src           = `https://www.youtube.com/embed/${projectYoutube}?si=JdLB_amOs5J74syQ`;
        projectVideo.style.display = 'block';
    } else {
        projectVideo.style.display = 'none';
        projectVideo.src           = '';
        if (projectImages.length > 0 && imgIndex >= 0) {
            projectImg.style.display = '';
            projectImg.classList.remove('loaded', 'animenterright', 'animenterleft', 'animexit');
            noImage.style.display = 'none';
            projectImg.src = projectImages[imgIndex];
            projectImg.onload  = () => { const cls = enterDir === 'left' ? 'animenterleft' : 'animenterright'; projectImg.classList.add('loaded', cls); setTimeout(() => projectImg.classList.remove(cls), 500); };
            projectImg.onerror = () => { noImage.style.display = 'block'; };
        } else {
            projectImg.style.display = '';
            projectImg.classList.remove('loaded');
            noImage.style.display = 'block';
        }
    }

    pageCounter.textContent =
        String(currentPage + 1).padStart(2, '0') + ' / ' +
        String(total).padStart(2, '0');
}

function changePage(newPage, dir) {
    const total = projectImages.length + (projectYoutube ? 1 : 0);
    if (total === 0) return;
    enterDir = dir === 'prev' ? 'left' : 'right';
    projectImg.classList.remove('animenterright', 'animenterleft');
    projectImg.classList.add('animexit');
    setTimeout(() => {
        projectImg.classList.remove('animexit', 'loaded');
        currentPage = newPage;
        render();
    }, 220);
}

prevBtn.addEventListener('click', () => {
    const total = projectImages.length + (projectYoutube ? 1 : 0);
    if (total === 0) return;
    changePage((currentPage - 1 + total) % total, 'prev');
});
nextBtn.addEventListener('click', () => {
    const total = projectImages.length + (projectYoutube ? 1 : 0);
    if (total === 0) return;
    changePage((currentPage + 1) % total, 'next');
});

let heartLiked = false;
heartIcon.addEventListener('click', () => {
    heartLiked = !heartLiked;
    heartPath.style.fill = heartLiked ? '#000' : 'none';
    heartBg.style.fill   = '#fff';
});

if (prevProjectBtn) {
    if (!prevProjectHref) {
        prevProjectBtn.style.display = 'none';
    } else {
        prevProjectBtn.addEventListener('click', () => pixelEnter(() => { window.location.href = prevProjectHref; }));
    }
}
if (nextProjectBtn) {
    if (!nextProjectHref) {
        nextProjectBtn.style.display = 'none';
    } else {
        nextProjectBtn.addEventListener('click', () => pixelEnter(() => { window.location.href = nextProjectHref; }));
    }
}

render();

const clickSound = new Audio('../sound/click.mp3');
document.addEventListener('click', () => { clickSound.currentTime = 0; clickSound.play(); });

document.querySelector('.topnav a#mpport').addEventListener('click', e => {
    e.preventDefault();
    pixelEnter(() => { window.location.href = '../homepage/home2.html'; });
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
  sq.classList.add('vectorpoint');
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
document.querySelectorAll('a, button, .softwaretag, #hearticon').forEach(el => {
  el.addEventListener('mouseenter', () => { isHovering = true; });
  el.addEventListener('mouseleave', () => { isHovering = false; });
});
