const button = document.querySelector('.button');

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
button.addEventListener('mouseenter', () => { isHovering = true; });
button.addEventListener('mouseleave', () => { isHovering = false; });

const clickSound = new Audio('../sound/click.mp3');
document.addEventListener('click', () => { clickSound.currentTime = 0; clickSound.play(); });

button.addEventListener('click', () => {
    pixelEnter(() => { window.location.href = '../homepage/home2.html'; });
});
