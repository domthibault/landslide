document.querySelectorAll('.video-preview').forEach(preview => {
  preview.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const videoId = new URL(preview.href).searchParams.get('v');
    if (!videoId) return;

    event.preventDefault();
    const excerpt = preview.closest('.video-excerpt');
    const title = excerpt.querySelector('.excerpt-title').textContent;
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
    player.title = `Playful Data — ${title}`;
    player.allow = 'autoplay; encrypted-media; picture-in-picture';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';

    excerpt.classList.add('is-playing');
    preview.replaceWith(player);
    player.focus();
  });
});
