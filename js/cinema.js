// Modo cinema para prévias dos projetos
const cinemaModal = document.getElementById('cinema-modal');
const mainPlayer = document.getElementById('main-player');
const intOverlay = document.getElementById('interaction-overlay');

export function openCinema(videoSrc, title) {
  if (!cinemaModal || !mainPlayer || !intOverlay) return;

  const titleEl = document.getElementById('cinema-title');
  if (titleEl) titleEl.innerText = title;

  const sourceEl = mainPlayer.querySelector('source');
  if (sourceEl) {
    sourceEl.src = videoSrc;
    mainPlayer.load();
  }

  cinemaModal.classList.add('open');
  mainPlayer.play();
  intOverlay.classList.remove('active');

  mainPlayer.ontimeupdate = () => {
    if (mainPlayer.currentTime >= 20 && !mainPlayer.paused) {
      mainPlayer.pause();
      intOverlay.classList.add('active');
    }
  };
}

export function resumeVideo() {
  if (!mainPlayer || !intOverlay) return;
  intOverlay.classList.remove('active');
  mainPlayer.play();
  mainPlayer.ontimeupdate = null;
}

export function closeCinema() {
  if (!cinemaModal || !mainPlayer) return;
  cinemaModal.classList.remove('open');
  mainPlayer.pause();
  mainPlayer.currentTime = 0;
}

// Modal de contato
export function openContact() {
  const modal = document.getElementById('contact-modal');
  if (modal) modal.classList.add('open');
}

export function closeContact() {
  const modal = document.getElementById('contact-modal');
  if (modal) modal.classList.remove('open');
}

