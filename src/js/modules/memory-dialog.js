const memories = {
  openair: {
    title: 'Open Air',
    date: '27. Juni 2026 · FreeFall Plaza, Moers',
    description:
      'Ein Sommertag im Freizeitpark: Das kukuru Soundsystem spielte House bis in die Abendstunden. Auf der Tanzfläche brachte Wassernebel Abkühlung.',
    hasPhoto: true,
    sourceLabel: 'Zum Rückblick',
  },
  winter: {
    title: 'Winter Afterwork',
    date: '17. Dezember 2025 · Glühweinpyramide, Moers',
    description:
      'Die Winterausgabe brachte House auf den Weihnachtsmarkt. Getanzt wurde unter freiem Himmel an der Glühweinpyramide.',
    sourceLabel: 'Zur Ankündigung',
  },
  kastell: {
    title: 'House After Work',
    date: 'Juni 2025 · Kastellplatz, Moers',
    description:
      'Für die House After Work Party wurde der Kastellplatz mitten in der Moerser Innenstadt zur Open-Air-Tanzfläche.',
    sourceLabel: 'Zur Ankündigung',
  },
};

export function setupMemoryDialog(dialog, cards) {
  const title = dialog.querySelector('#memory-title');
  const date = dialog.querySelector('.dialog-date');
  const description = dialog.querySelector('.dialog-description');
  const figure = dialog.querySelector('.dialog-figure');
  const source = dialog.querySelector('.dialog-source');
  let lastOpenedCard;

  for (const card of cards) {
    const memory = memories[card.dataset.memory];
    if (!memory) continue;

    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      event.preventDefault();
      lastOpenedCard = card;
      title.textContent = memory.title;
      date.textContent = memory.date;
      description.textContent = memory.description;
      figure.hidden = !memory.hasPhoto;
      source.href = card.href;
      source.textContent = memory.sourceLabel;
      dialog.showModal();
    });
  }

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => lastOpenedCard?.focus({ preventScroll: true }));
}
