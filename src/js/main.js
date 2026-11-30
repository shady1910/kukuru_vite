import { setupMemoryDialog } from './modules/memory-dialog.js';
import { setupSpotifyAutoplay } from './modules/spotify-autoplay.js';

const spotifyPlayer = document.querySelector('.spotify-player');
if (spotifyPlayer) setupSpotifyAutoplay(spotifyPlayer);

const dialog = document.querySelector('.memory-dialog');
if (typeof dialog?.showModal === 'function') {
  setupMemoryDialog(dialog, document.querySelectorAll('[data-memory]'));
}
