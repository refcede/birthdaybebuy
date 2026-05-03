// --- AUDIO PLAYER LOGIC ---
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-control');
let isPlaying = false;

// Fungsi untuk mencoba memutar musik
function tryPlayMusic() {
    if (!isPlaying) {
        music.play().then(() => {
            isPlaying = true;
            musicBtn.classList.add('playing');
        }).catch(err => {
            console.log("Browser masih memblokir audio. Butuh interaksi lebih lanjut.");
        });
    }
}

// 1. Pemicu Musik: Langsung nyala saat klik atau sentuh layar pertama kali
// Menambahkan 'touchstart' agar lebih responsif di layar HP
window.addEventListener('click', tryPlayMusic, { once: true });
window.addEventListener('touchstart', tryPlayMusic, { once: true });

// 2. Tombol Floating untuk Play/Pause Manual
musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Mencegah bentrok dengan pemicu layar
    if (isPlaying) {
        music.pause();
        musicBtn.classList.remove('playing');
    } else {
        music.play();
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// --- GENERATOR PARTIKEL BACKGROUND (SVG) ---
const heartContainer = document.getElementById('heart-container');
const particlesSVG = [
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="var(--deep-pink)" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--deep-pink)" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--deep-pink)" stroke-width="2"><path d="M12 3v18M3 12h18M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728"/></svg>`
];

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.innerHTML = particlesSVG[Math.floor(Math.random() * particlesSVG.length)];
    particle.style.left = Math.random() * 100 + 'vw';
    const scale = Math.random() * 0.8 + 0.5; 
    particle.style.transform = `scale(${scale})`;
    particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
    heartContainer.appendChild(particle);
    setTimeout(() => { particle.remove(); }, 8000);
}
setInterval(createParticle, 400);

// --- INTERSECTION OBSERVER ---
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('active'); }
    });
}, observerOptions);
document.querySelectorAll('.reveal').forEach(el => { observer.observe(el); });