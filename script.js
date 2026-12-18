document.addEventListener("DOMContentLoaded", () => {
  const envelopeScreen = document.getElementById("envelope-screen");
  const envelope = document.getElementById("envelope");
  const openBtn = document.getElementById("open-invitation-btn");
  const mainInvitation = document.getElementById("main-invitation");

  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const backToTopBtn = document.getElementById("back-to-top");
  const petalsContainer = document.getElementById("petals-container");

  // Volume awal yang nyaman
  bgMusic.volume = 0.45;
  let isMusicPlaying = false;

  // =========================================================
  // 1. EFEK KELOPAK BUNGA PINK
  // =========================================================
  function createPetals(count = 16) {
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      const size = Math.random() * 10 + 9;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 0.78}px`;
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.animationDuration = `${Math.random() * 8 + 10}s`;
      petal.style.animationDelay = `${Math.random() * 10}s`;
      petalsContainer.appendChild(petal);
    }
  }
  createPetals(16);

  // =========================================================
  // 2. KONTROL MUSIK (HANYA SETELAH INTERAKSI PENGGUNA)
  // =========================================================
  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute(
      "aria-label",
      playing ? "Hentikan musik latar" : "Putar musik latar"
    );
  }

  function playMusic() {
    bgMusic
      .play()
      .then(() => updateMusicUI(true))
      .catch(() => updateMusicUI(false));
  }

  musicToggle.addEventListener("click", () => {
    if (isMusicPlaying) {
      bgMusic.pause();
      updateMusicUI(false);
    } else {
      playMusic();
    }
  });

  // =========================================================
  // 3. ANIMASI BUKA AMPLOP & TRANSISI KE HALAMAN UTAMA
  // =========================================================
  openBtn.addEventListener("click", () => {
    openBtn.disabled = true;
    envelope.classList.add("is-open");
    playMusic();

    setTimeout(() => {
      mainInvitation.classList.remove("hidden");
      envelopeScreen.classList.add("fade-out");
      window.scrollTo({ top: 0, behavior: "instant" });
      triggerRevealCheck();
    }, 1150);

    setTimeout(() => {
      envelopeScreen.style.display = "none";
    }, 2100);
  });

  // =========================================================
  // 4. COUNTDOWN TIMER REAL-TIME (WIB / UTC+7)
  // Target: Sabtu, 26 Desember 2026 pukul 13.00 WIB
  // =========================================================
  const targetTimestamp = new Date("2026-12-26T13:00:00+07:00").getTime();

  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const countdownGrid = document.getElementById("countdown-grid");
  const countdownLiveMsg = document.getElementById("countdown-live-msg");

  function setAnimatedValue(el, value) {
    const formatted = String(value).padStart(2, "0");
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      el.classList.remove("tick");
      void el.offsetWidth;
      el.classList.add("tick");
    }
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = targetTimestamp - now;

    if (distance <= 0) {
      countdownGrid.classList.add("hidden");
      countdownLiveMsg.classList.remove("hidden");
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    setAnimatedValue(cdDays, days);
    setAnimatedValue(cdHours, hours);
    setAnimatedValue(cdMinutes, minutes);
    setAnimatedValue(cdSeconds, seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================
  // 5. SCROLL REVEAL & BACK TO TOP
  // =========================================================
  const revealElements = document.querySelectorAll(".reveal");

  function triggerRevealCheck() {
    const triggerBottom = window.innerHeight * 0.9;
    revealElements.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < triggerBottom) {
        el.classList.add("is-visible");
      }
    });
  }

  window.addEventListener("scroll", () => {
    triggerRevealCheck();
    if (window.scrollY > 360) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});