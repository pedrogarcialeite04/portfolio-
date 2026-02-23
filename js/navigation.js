// Navegação entre sessões e animações GSAP
export function switchTab(tabId) {
  const currentView = document.querySelector('.view.active');
  const nextView = document.getElementById(tabId);

  if (!currentView || !nextView || currentView === nextView) return;

  gsap.to(currentView, {
    opacity: 0,
    scale: 1.1,
    filter: 'blur(10px)',
    duration: 0.5,
    ease: 'power2.inOut',
    onComplete: () => {
      currentView.classList.remove('active');
      nextView.classList.add('active');

      gsap.set(nextView, { opacity: 0, scale: 0.9, filter: 'blur(0px)' });
      gsap.to(nextView, {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        ease: 'expo.out',
      });

      if (tabId === 'projects') {
        gsap.from('.gallery-item', {
          y: 100,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'back.out(1.7)',
        });
      } else if (tabId === 'social') {
        gsap.from('.social-row', {
          x: -100,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
        });
      }
    },
  });
}

// Navegação horizontal da galeria (setas)
document.addEventListener('DOMContentLoaded', () => {
  const galleryContainer = document.getElementById('galleryContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!galleryContainer || !prevBtn || !nextBtn) return;

  const scrollAmount = window.innerWidth > 1400 ? 600 : 400;

  prevBtn.addEventListener('click', () => {
    galleryContainer.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth',
    });
  });

  nextBtn.addEventListener('click', () => {
    galleryContainer.scrollBy({
      left: scrollAmount,
      behavior: 'smooth',
    });
  });
});

