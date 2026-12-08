(() => {
  const chapters = [...document.querySelectorAll('.scene[data-chapter]')];
  const navLinks = [...document.querySelectorAll('.chapter-nav a')];
  const progress = document.getElementById('progress-fill');
  const currentLabel = document.getElementById('current-chapter');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal scene details as they enter view. Keep all story copy in index.html.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Update the chapter marker, sidebar progress, and active chapter link.
  const chapterObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const index = chapters.indexOf(visible.target);
    currentLabel.textContent = visible.target.dataset.chapter;
    navLinks.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    const value = chapters.length <= 1 ? 0 : (index / (chapters.length - 1)) * 100;
    if (window.innerWidth <= 650) progress.style.width = `${value}%`;
    else progress.style.height = `${value}%`;
  }, { threshold: [0.15, 0.35, 0.55] });
  chapters.forEach(chapter => chapterObserver.observe(chapter));

  // Envelopes each control its own letter and announce open/closed state.
  document.querySelectorAll('.envelope').forEach(button => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      const letter = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', String(!open));
      letter.hidden = open;
    });
  });

  // Music is opt-in. Add your own MP3 at assets/music.mp3.
  const audio = document.getElementById('background-music');
  const musicButton = document.getElementById('music-toggle');
  const musicLabel = musicButton.querySelector('.music-label');
  musicButton.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicButton.setAttribute('aria-pressed', 'true');
        musicButton.setAttribute('aria-label', 'Pause background music');
        musicLabel.textContent = 'Pause music';
      } catch (error) {
        musicLabel.textContent = 'Add music file';
      }
    } else {
      audio.pause();
      musicButton.setAttribute('aria-pressed', 'false');
      musicButton.setAttribute('aria-label', 'Play background music');
      musicLabel.textContent = 'Play music';
    }
  });
  audio.addEventListener('ended', () => {
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.setAttribute('aria-label', 'Play background music');
    musicLabel.textContent = 'Play music';
  });
  audio.addEventListener('pause', () => {
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.setAttribute('aria-label', 'Play background music');
    musicLabel.textContent = 'Play music';
  });

  // Replay resets the journey to its opening chapter.
  document.getElementById('replay-button').addEventListener('click', () => {
    if (reduceMotion) document.getElementById('opening').scrollIntoView();
    else document.getElementById('opening').scrollIntoView({ behavior: 'smooth' });
  });
})();
