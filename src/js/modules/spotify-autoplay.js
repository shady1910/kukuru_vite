export function setupSpotifyAutoplay(player) {
  const iframe = player.querySelector('iframe');
  const playlist = new URL(iframe.src);
  playlist.pathname = playlist.pathname.replace('/embed/', '/');

  window.onSpotifyIframeApiReady = (api) => {
    const options = { url: playlist.href, width: '100%', height: Number(iframe.height) };

    api.createController(iframe, options, (controller) => {
      player.querySelector('iframe').title = iframe.title;
      controller.addListener('ready', () => controller.play());
    });
  };

  const script = document.createElement('script');
  script.src = 'https://open.spotify.com/embed/iframe-api/v1';
  script.async = true;
  document.head.append(script);
}
