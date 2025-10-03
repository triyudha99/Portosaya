const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const modeSwitchMobile = document.getElementById('mode-switch-mobile');
const modeSwitchDesktop = document.getElementById('mode-switch-desktop');
const modeIconMobile = document.getElementById('mode-icon-mobile');
const modeIconDesktop = document.getElementById('mode-icon-desktop');
const body = document.getElementById('body');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('menu-open');
    mobileMenu.classList.toggle('menu-closed');
    menuBtn.classList.toggle('open');
    document.body.classList.toggle('overflow-hidden'); // Prevent body from scrolling when menu is open
});

// Close menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('menu-closed');
        mobileMenu.classList.remove('menu-open');
        menuBtn.classList.remove('open');
        document.body.classList.remove('overflow-hidden');
    });
});

const toggleMode = () => {
    // Cari heading dan paragraph utama (About Me/Home Section)
    const heading = document.querySelector('#home h1');
    const paragraph = document.querySelector('#home p');

    if (body.classList.contains('bg-black')) {
        body.classList.remove('bg-black', 'text-white');
        body.classList.add('bg-white', 'text-red-700');
        body.style.backgroundImage = "url('/gambar/bg003.png')";
        modeIconMobile.src = '/gambar/sharinggan (1).png';
        modeIconDesktop.src = '/gambar/sharinggan (2).png';
        modeIconMobile.classList.add('sharingan-animate');
        modeIconDesktop.classList.add('sharingan-animate');
        // Change text to Korean
        if (heading && paragraph) {
            heading.innerHTML = '<span class="text-[38px] font-bold text-white song-myung-regular">저는 무함마드입니다.</span><br><span class="text-2xl md:text-4xl text-white">한 인간으로서...</span>';
            paragraph.innerHTML = '<span class="text-lg md:text-2xl song-myung-regular text-white">어둠 속에서 나는 창조하고, 희생을 통해 나 자신을 연마합니다. 디자인은 눈에 보이는 것이 아니라, 그림자 속에서 느껴지는 것입니다.</span>';
            heading.style.whiteSpace = "nowrap";
        }
    } else {
        body.classList.remove('bg-white', 'text-red-700');
        body.classList.add('bg-black', 'text-white');
        body.style.backgroundImage = "url('/gambar/bg02.jpg')";
        modeIconMobile.src = '/gambar/sharinggan (2).png';
        modeIconDesktop.src = '/gambar/sharinggan (1).png';
        modeIconMobile.classList.add('sharingan-animate');
        modeIconDesktop.classList.add('sharingan-animate');
        // Change text back to English
        if (heading && paragraph) {
            heading.innerHTML = 'I\'M <span class="text-red-600">MUHAMMAD</span><br> A Human Being...';
            paragraph.textContent = 'In darkness, I create. Through sacrifice, I refine. Design is not what is seen, but what is felt in the shadows';
        }
    }
};

modeSwitchMobile.addEventListener('click', toggleMode);
modeSwitchDesktop.addEventListener('click', toggleMode);

// Sharingan hover effect for skill cards
const sharinganImages = [
  'mata shraringgan red/11.png',
  'mata shraringgan red/13.png',
  'mata shraringgan red/14.png',
  'mata shraringgan red/16.png',
  'mata shraringgan red/18.png'
];

document.addEventListener('DOMContentLoaded', () => {
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const randomImg = sharinganImages[Math.floor(Math.random() * sharinganImages.length)];
      card.classList.add('hovered');
      card.style.setProperty('--sharingan-img', `url('${randomImg}')`);
      card.querySelector('img').style.opacity = '0.7';
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('hovered');
      card.style.removeProperty('--sharingan-img');
      card.querySelector('img').style.opacity = '1';
    });
  });
});

// ANIMASI BURUNG GAGAK (DESKTOP INTENS)
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createCrowIntense() {
  const crowImgs = [
    '/burunggagak/gagak (1).png',
    '/burunggagak/gagak (2).png',
    '/burunggagak/gagak (3).png',
    '/burunggagak/gagak (4).png',
    '/burunggagak/gagak (5).png',
    '/burunggagak/gagak (6).png',
    '/burunggagak/gagak (7).png',
    '/burunggagak/gagak (8).png'
  ];
  const crow = document.createElement('img');
  crow.src = crowImgs[Math.floor(Math.random() * crowImgs.length)];
  crow.className = 'crow-anim pointer-events-none';
  crow.style.position = 'absolute';
  crow.style.width = randomBetween(90, 180) + 'px'; // ukuran lebih besar
  crow.style.top = randomBetween(10, 80) + 'vh';
  crow.style.left = randomBetween(-20, 100) + 'vw';
  crow.style.opacity = 0;
  crow.style.transition = 'transform 5.5s linear, opacity 2.2s';
  crow.style.zIndex = 30;
  return crow;
}

function animateCrowIntense(crow, container) {
  const startLeft = randomBetween(-10, 110);
  const endLeft = randomBetween(-10, 110);
  const startTop = randomBetween(10, 80);
  const endTop = randomBetween(10, 80);
  crow.style.left = startLeft + 'vw';
  crow.style.top = startTop + 'vh';
  crow.style.opacity = 1;
  crow.style.transform = 'scale(' + randomBetween(0.8, 1.2) + ')';
  setTimeout(() => {
    crow.style.left = endLeft + 'vw';
    crow.style.top = endTop + 'vh';
    crow.style.opacity = 0;
  }, 200);
  setTimeout(() => {
    if (crow.parentNode) crow.parentNode.removeChild(crow);
  }, 5700);
}

function spawnCrowBurst() {
  const container = document.getElementById('crows-animation');
  if (!container || window.innerWidth < 768) return;
  // Banyak burung sekaligus (misal 10-18)
  const jumlah = Math.floor(randomBetween(10, 18));
  for (let i = 0; i < jumlah; i++) {
    setTimeout(() => {
      const crow = createCrowIntense();
      container.appendChild(crow);
      animateCrowIntense(crow, container);
    }, randomBetween(0, 800));
  }
}

// ANIMASI BURUNG GAGAK (BANJIR)
function spawnCrowFlood() {
  const container = document.getElementById('crows-animation');
  if (!container) return;
  // Jumlah burung sangat banyak (misal 40-60 per burst)
  const jumlah = Math.floor(randomBetween(40, 60));
  for (let i = 0; i < jumlah; i++) {
    setTimeout(() => {
      const crow = createCrowIntense();
      container.appendChild(crow);
      animateCrowIntense(crow, container);
    }, randomBetween(0, 1200));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth >= 768) {
    setInterval(spawnCrowBurst, 5000);
    spawnCrowBurst(); // animasi pertama langsung muncul
  }
  setInterval(spawnCrowFlood, 2500); // banjir gagak tiap 2.5 detik
  spawnCrowFlood(); // animasi pertama langsung muncul
});
