// const hamburger = document.querySelector(".hamburger");
// hamburger.addEventListener("click", () => {
//     hamburger.classlist.toggle("active");
// });


const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.sp-nav');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');
  nav.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});


// カラフルなシャボン玉

const bubbleArea = document.querySelector('.bubbles');

// シャボン玉を作る
function createBubble() {

    const bubble = document.createElement('span');

    bubble.classList.add('bubble');

    // 大きさをランダムにする
    const size = Math.random() * 70 + 30;

    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';

    // 横の位置
    bubble.style.left = Math.random() * 100 + '%';

    // 浮かぶ速さ
    const duration = Math.random() * 5 + 7;

    bubble.style.animationDuration = duration + 's';

    // カラフルな色
    const colors = [
        'rgba(255, 0, 100, 0.95)',
        'rgba(0, 180, 255, 0.95)',
        'rgba(170, 0, 255, 0.65)',
        'rgba(255, 210, 0, 0.95)',
        'rgba(0, 255, 130, 0.65)',
        'rgba(255, 100, 0, 0.65)',
        'rgba(255, 0, 220, 0.65)'
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    bubble.style.background = `
        radial-gradient(
            circle at 30% 25%,
            rgba(255,255,255,0.95),
            ${color},
            rgba(255,255,255,0.1)
        )
    `;

    bubbleArea.appendChild(bubble);

    // 消す
    setTimeout(() => {
        bubble.remove();
    }, duration * 1000);

}

// 0.15秒ごとに発生！
setInterval(createBubble, 500);
// 花びら
const petalArea = document.querySelector('.petals');

if (petalArea) {
    const colors = [
        'rgba(255, 182, 193, 0.7)',
        'rgba(255, 160, 180, 0.7)',
        'rgba(255, 210, 220, 0.7)',
        'rgba(255, 192, 203, 0.7)',
        'rgba(255, 230, 235, 0.7)'
    ];

    function createPetal() {
        const petal = document.createElement('span');
        petal.classList.add('petal');

        const size = Math.random() * 15 + 10;
        const color = colors[Math.floor(Math.random() * colors.length)];

        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.background = color;
        petal.style.animationDuration = (Math.random() * 5 + 6) + 's';

        petalArea.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 12000);
    }

    setInterval(createPetal, 300);
}
// カラフルなハート
const heartArea = document.querySelector('.hearts');

if (heartArea) {
    const colors = [
        '#ff0055',
        '#ff6600',
        '#ffe066',
        '#7bed9f',
        '#70a1ff',
        '#ff00cc',
        '#ff85d5',
        '#ff333f'
    ];

    function createHeart() {
        const heart = document.createElement('span');
        heart.classList.add('heart');

        const size = Math.random() * 20 + 15;
        const color = colors[Math.floor(Math.random() * colors.length)];

        heart.innerHTML = '♥';
        heart.style.color = color;
        heart.style.fontSize = size + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';

        heartArea.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 11000);
    }

    setInterval(createHeart, 250);
}
