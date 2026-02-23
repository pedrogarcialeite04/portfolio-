import './js/particles.js';
import './js/navigation.js';
import './js/tilt.js';
import './js/typewriter.js';
import './js/cinema.js';

import { switchTab } from './js/navigation.js';
import { openCinema, resumeVideo, closeCinema, openContact, closeContact } from './js/cinema.js';

// Expõe as funções usadas no HTML globalmente
Object.assign(window, {
  switchTab,
  openCinema,
  resumeVideo,
  closeCinema,
  openContact,
  closeContact,
});