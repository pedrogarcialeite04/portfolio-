// Efeito 3D tilt nos cards de redes sociais
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.holo-social-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const xCenter = rect.width / 2;
      const yCenter = rect.height / 2;

      const rotateX = ((y - yCenter) / yCenter) * -10;
      const rotateY = ((x - xCenter) / xCenter) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

      const glow = card.querySelector('.glow-bg');
      if (glow) {
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
        glow.style.transform = 'translate(-50%, -50%)';
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
});

