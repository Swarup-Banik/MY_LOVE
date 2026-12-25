/**
 * Background music toggle (off by default, plays /public/music.mp3 if present).
 * Gracefully degrades with no console error spam if the file is absent.
 */
export function initAudio(content) {
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');
  const audio = document.getElementById('bg-music');
  if (!btn || !audio) return;

  audio.src = content.music.src;
  audio.volume = 0.42;

  let isPlaying = false;
  let available = true;

  const syncUI = () => {
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('aria-pressed', String(isPlaying));
    const text = !available ? 'No music.mp3' : isPlaying ? content.music.labelOn : content.music.labelOff;
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
    if (label) {
      label.textContent = !available ? 'Add music.mp3' : isPlaying ? 'Sound On' : 'Sound Off';
    }
  };

  audio.addEventListener('error', () => {
    available = false;
    isPlaying = false;
    syncUI();
  });

  btn.addEventListener('click', async () => {
    if (!available) return;
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      syncUI();
      return;
    }
    try {
      await audio.play();
      isPlaying = true;
    } catch {
      // Missing /music.mp3 or blocked autoplay
      isPlaying = false;
      available = audio.error ? false : true;
    }
    syncUI();
  });

  syncUI();
}
