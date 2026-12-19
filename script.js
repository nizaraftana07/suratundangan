// === KONFIGURASI YANG BISA ANDA GANTI ===
const MAPS_URL = "https://maps.app.goo.gl/oUydJEp89GPJmk7T7?g_st=aw"; // Ganti dengan link Google Maps lokasi acara
const TARGET_DATE = new Date("2026-12-28T09:00:00+07:00").getTime();

// Terapkan link Google Maps
document.getElementById("maps-link").href = MAPS_URL;

// Baca nama tamu dari URL ?to=Nama+Tamu
const params = new URLSearchParams(window.location.search);
const guestParam = params.get("to");
if (guestParam) {
  document.getElementById("guest-name").textContent = guestParam;
}

// Kontrol Cover & Musik
const cover = document.getElementById("cover");
const openBtn = document.getElementById("open-btn");
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let isPlaying = false;

function toggleMusic(forcePlay = false) {
  if (forcePlay || !isPlaying) {
    music.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
    }).catch(() => {});
  } else {
    music.pause();
    isPlaying = false;
    musicBtn.classList.remove("playing");
  }
}

openBtn.addEventListener("click", () => {
  cover.classList.add("hide");
  document.body.classList.remove("locked");
  toggleMusic(true);
});

musicBtn.addEventListener("click", () => toggleMusic(false));

// Hitung Mundur
function updateCountdown() {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    document.getElementById("cd-days").textContent = "00";
    document.getElementById("cd-hours").textContent = "00";
    document.getElementById("cd-minutes").textContent = "00";
    document.getElementById("cd-seconds").textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("cd-seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Animasi muncul saat di-scroll
const cards = document.querySelectorAll("section.card");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

cards.forEach((card) => observer.observe(card));

// Modal Zoom QRIS
function openZoom(src, title) {
  document.getElementById("modal-img").src = src;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("qris-modal").classList.add("open");
}

function closeZoom() {
  document.getElementById("qris-modal").classList.remove("open");
}

// Efek Kelopak Bunga Jatuh
(function createPetals() {
  const container = document.createElement("div");
  container.className = "petal-container";
  document.body.appendChild(container);

  const totalPetals = 18;

  for (let i = 0; i < totalPetals; i++) {
    const petal = document.createElement("span");
    const isBlue = Math.random() > 0.5;
    petal.className = `petal ${isBlue ? "blue" : "pink"}`;

    const size = Math.random() * 10 + 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.75}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${Math.random() * 6 + 7}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;

    container.appendChild(petal);
  }
})();