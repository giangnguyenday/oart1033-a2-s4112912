window.addEventListener('DOMContentLoaded', () => pixelExit());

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
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => { isHovering = true; });
  el.addEventListener('mouseleave', () => { isHovering = false; });
});

const text = "[PROFILE ID]";
const container = document.querySelector(".title");

container.innerHTML = text
  .split("")
  .map((char, i) => {
    if (char === " ") return `<span style="width:10px"></span>`;
    return `<span style="animation-delay:${i * 0.1}s">${char}</span>`;
  })
  .join("");

  setInterval(() => {
  const spans = document.querySelectorAll(".title span");
  spans.forEach(span => {
    span.style.animation = "none";
    span.offsetHeight;
    span.style.animation = "";
  });
}, 2000);

// Same effect for frow1 and frow2
['frow1', 'frow2'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  const txt = el.textContent.trim();
  el.innerHTML = txt.split("").map((char, i) =>
    char === " "
      ? `<span style="display:inline-block;width:0.4em"></span>`
      : `<span style="animation-delay:${i * 0.07}s">${char}</span>`
  ).join("");

  setInterval(() => {
    el.querySelectorAll("span").forEach(span => {
      span.style.animation = "none";
      span.offsetHeight;
      span.style.animation = "";
    });
  }, 2000);
});

(function() {
  const biocard   = document.getElementById('biocard');
  const profileid = document.getElementById('profileid');
  const cs        = document.querySelector('.computerscreen');
  if (!biocard || !profileid) return;

  function update() {
    const s   = window.scrollY;
    const vh  = window.innerHeight;
    const cardH = biocard.offsetHeight;

    // --- BIO CARD ---
    // Starts at bottom (top = vh), pins at screen center
    const pinY      = (vh - cardH) / 2;
    const pinScroll = vh - pinY;          // scroll needed to center bio card
    biocard.style.top = Math.max(pinY, vh - s) + 'px';

    // --- PROFILE ID ---
    // Only starts moving into view AFTER bio card is fully pinned + 1 more full scroll
    const profileStartScroll = pinScroll + vh; // starts entering vh below after pin
    const profileOffset = s - profileStartScroll;
    const profileTop = profileOffset < 0 ? vh : vh - profileOffset;
    profileid.style.top = profileTop + 'px';

    // Dots: fade in when profile reaches center
    if (profileTop < vh * 0.6) {
      cs && cs.classList.add('blocks-visible');
    } else {
      cs && cs.classList.remove('blocks-visible');
    }
  }

  window.addEventListener('scroll', update);
  update();
})();


(function() {
  const biocard  = document.getElementById('biocard');
  const biocard2 = document.querySelector('.biocard2');
  if (!biocard || !biocard2) return;

  function update() {
    const s      = window.scrollY;
    const vh     = window.innerHeight;
    const cardH  = biocard.offsetHeight;
    const card2H = biocard2.offsetHeight;

    const pinY      = (vh - cardH) / 2;
    const pinScroll = vh - pinY;

    const pin2Y       = (vh - card2H) / 2;
    const card2Start  = pinScroll + vh * 3;
    const card2Offset = s - card2Start;
    biocard2.style.top = (card2Offset < 0 ? vh : Math.max(pin2Y, vh - card2Offset)) + 'px';
  }

  window.addEventListener('scroll', update);
  update();
})();

document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("typing-text");
  const textEl = document.getElementById("typed");
  const cursor = document.getElementById("cursor");

  if (!container || !textEl || !cursor) return;

  const fullText = `Hi, my name is Minh, I'm a visual creative based in Ho Chi Minh City {l:42,21,53,67,69,43,61}. My practices are mostly graphic design, editorial design with a strong style of color.I like learning from my surroundings and experience! {b:64,91,87,17,22,76,17} Looking forward to collaborate with you! {l:25,25,64,22,72,14,33,21,79,67}`;

  let i = 0;

  function typeWriter() {
    if (i < fullText.length) {
      const char = fullText[i];
      textEl.textContent += char;

      let speed = 45;

      if (char === "," || char === ".") speed = 200;
      if (char === "!") speed = 250;
      if (char === "{") speed = 200;
      if (char === "}") speed = 100;

      i++;
      setTimeout(typeWriter, speed);
    } else {
     
      cursor.classList.add("done");
    }
  }

  typeWriter();
});

// Click dots to toggle info
document.querySelectorAll('.blocks-container .block1, .blocks-container .block2, .blocks-container .block3, .blocks-container .block4, .blocks-container .block5, .blocks-container .block6').forEach(block => {
  block.addEventListener('click', () => {
    const isActive = block.classList.contains('active');
    document.querySelectorAll('.blocks-container > div').forEach(b => b.classList.remove('active'));
    if (!isActive) block.classList.add('active');
  });
});
