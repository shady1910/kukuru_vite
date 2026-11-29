export function setupHeroMotion(hero) {
  const toggle = hero.querySelector('.motion-toggle');
  if (!toggle) return;

  hero.dataset.motion = 'playing';
  toggle.addEventListener('click', () => {
    const isPlaying = hero.dataset.motion === 'playing';
    hero.dataset.motion = isPlaying ? 'paused' : 'playing';
    toggle.setAttribute(
      'aria-label',
      isPlaying ? 'Flamingo-Animation fortsetzen' : 'Flamingo-Animation pausieren',
    );
  });
}
