import { setupHeroMotion } from './modules/hero-motion.js';
import { setupMemoryDialog } from './modules/memory-dialog.js';

const hero = document.querySelector('.hero');
if (hero) setupHeroMotion(hero);

const dialog = document.querySelector('.memory-dialog');
if (typeof dialog?.showModal === 'function') {
  setupMemoryDialog(dialog, document.querySelectorAll('[data-memory]'));
}
