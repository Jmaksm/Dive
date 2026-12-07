(() => {
  
  // DOM References & Accessibility Setup
  const shell = document.getElementById('dive-story');
  const scroller = shell.querySelector('.dive-story-scroller');
  const canvas = shell.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const lines = [...shell.querySelectorAll('.dive-story-line')];
  const prompt = shell.querySelector('.dive-story-prompt');
  const progressBar = shell.querySelector('.dive-story-progress span');

  // Respect user's OS-level reduced motion preference
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Pre-cache word elements per story passage for staggered fade-ins
  const words = lines.map(line => [...line.querySelectorAll('.story-word')]);

  // The following figure was animated with the help of Codex and modified to display a short inspiring story */
  // ASCII Art & Animation Constants
  const boat = [
    "                      |<3                    ",
    "                     /|\\                     ",
    "                    / |\\                     ",
    "                   /  |:\\                    ",
    "                  /   |  \\                   ",
    "                 /    |  \\                   ",
    "                /.  . | : \\                  ",
    "               /      |    \\                 ",
    "              /       |     \\                ",
    "             / .  .  .|  :  \\                ",
    "            /         |      \\               ",
    "           /          |       \\              ",
    "          /  .  .  .  |   :    \\             ",
    "         /____________|__________\\           ",
    "       \\      .      :).       .     /       ",
    "        \\___________________________/        "
  ];
  const symbols = ['.', ':', '~', '+', '*', '=', '-'];

  // Runtime State
  let width = 0, height = 0, dpr = 1, frame = 0, isOpen = false;
  let progress = 0, finaleTimer = null, previousOverflow = '', previousFocus = null;

  // Scale the backing canvas for crisp rendering on high-DPI displays (capped at 1.5x for performance)
  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Hermite smoothstep interpolation: maps x in [a, b] to a smooth S-curve in [0, 1]
  const smooth = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  // Update scroll progress bar and orchestrates passage/word opacity transitions
  function updateCopy() {
    const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    progress = Math.max(0, Math.min(1, scroller.scrollTop / max));
    progressBar.style.transform = `scaleX(${progress})`;

    // The scene stays fixed and scroll controls the timing
    const storyPosition = progress * lines.length;
    lines.forEach((line, i) => {
      
      // Normalized progress within the current passage (0.0 = start, 1.0 = end)
      const local = storyPosition - i;
      const enter = i === 0 ? 1 : smooth(.03, .2, local);

      // Passages stay in place and hand off through a gentle crossfade (last line stays visible)
      const leaving = i === lines.length - 1 ? 0 : smooth(.80, 1.18, local);
      line.style.opacity = String(enter * (1 - leaving));

      // Reveal words sequentially in chunks of 4 during the first ~70% of the passage
      const chunkSize = 4;
      const chunkCount = Math.max(1, Math.ceil(words[i].length / chunkSize));
      words[i].forEach((word, j) => {
        const chunk = Math.floor(j / chunkSize);
        const start = .04 + (chunk / chunkCount) * .58;
        const shown = i === 0 && chunk === 0 ? 1 : smooth(start, start + .12, local);
        word.style.opacity = String(shown);
      });
    });

    // Hide initial scroll hint once the user begins scrolling
    prompt.style.opacity = progress > .035 ? '0' : '1';

    // Schedule auto-close shortly after the final word of the story fully appears
    const finalWords = words[words.length - 1] || [];
    const finalWordVisible = Number(finalWords[finalWords.length - 1]?.style.opacity || 0) >= .98;
    if (progress >= .95 && finalWordVisible && !finaleTimer) {
      finaleTimer = setTimeout(finishStory, 250);
    }
    if ((!finalWordVisible || progress < .95) && finaleTimer) {
      clearTimeout(finaleTimer);
      finaleTimer = null;
    }
  }

  // Render the dark background, animated ASCII waterline, and bobbing sailboat
  function drawOcean(now) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    const time = reduced ? 0 : now / 1000;
    const seaLevel = height * .73;

    ctx.fillStyle = '#0d0e12';
    ctx.fillRect(0, 0, width, height);

    // One continuous row of ASCII forms a gently moving waterline
    ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const seaChars = ['~', '-', '~', ':', '.', '~', '='];
    for (let x = 0, column = 0; x < width; x += 10, column++) {
      const wave = Math.sin(x * .018 - time * .65) * 1.5;
      const shimmer = .33 + .2 * ((Math.sin(x * .035 - time * .8) + 1) / 2);
      ctx.fillStyle = `rgba(190,221,222,${shimmer})`;
      const symbol = seaChars[(column + Math.floor((Math.sin(x * .01 - time * .4) + 1) * 1.5)) % seaChars.length];
      ctx.fillText(symbol, x, seaLevel + wave);
    }

    // Scale ASCII boat font size responsively so it fits narrow viewports
    const fontSize = Math.max(5, Math.min(6, width / 106, height / 95));
    const lineHeight = fontSize * 1.12;
    const boatY = seaLevel - boat.length * lineHeight - 1 + (reduced ? 0 : Math.sin(time * .65) * 2.5);
    const sailingX = width * .5 + (reduced ? 0 : Math.sin(time * .18) * Math.min(width * .055, 48));

    // Apply subtle heave (boatY), sway (sailingX), and pitch (rotate)
    ctx.save();
    ctx.translate(sailingX, boatY);
    ctx.rotate(reduced ? 0 : Math.sin(time * .45) * .008);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.shadowColor = 'rgba(218,241,239,.25)';
    ctx.shadowBlur = 5;
    ctx.fillStyle = 'rgba(242,249,246,.95)';
    boat.forEach((line, i) => ctx.fillText(line, 0, i * lineHeight));
    ctx.restore();
  }

  // Re-verify completion thresholds before closing in case the user scrolled back up
  function finishStory() {
    finaleTimer = null;
    const finalWords = words[words.length - 1] || [];
    if (!isOpen || progress < .95 || Number(finalWords[finalWords.length - 1]?.style.opacity || 0) < .98) return;
    closeStory();
  }

  // Main requestAnimationFrame function render loop
  function loop(now) {
    if (!isOpen) return;
    drawOcean(now);
    frame = requestAnimationFrame(loop);
  }

  // Exit the story overlay, restores page scroll/focus, and waits for CSS fade-out
  function closeStory() {
    if (!isOpen) return;
    clearTimeout(finaleTimer);
    finaleTimer = null;
    isOpen = false;
    cancelAnimationFrame(frame);

    shell.classList.add('is-leaving');
    document.body.style.overflow = previousOverflow;
    setTimeout(() => {
      if (!isOpen) {
        shell.hidden = true;
        shell.classList.remove('is-leaving');
        if (previousFocus) previousFocus.focus({ preventScroll: true });
      }
    }, reduced ? 0 : 1200);
  }

  // Public entry point to launch the full-screen story overlay
  window.openDiveStory = () => {
    if (isOpen) return;
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;

    if (typeof switchView === 'function') switchView('descent');
    window.scrollTo({ top: 0, behavior: 'auto' });

    document.body.style.overflow = 'hidden';
    shell.hidden = false;
    shell.classList.remove('is-leaving');
    scroller.scrollTop = 0;
    isOpen = true;

    resize();
    updateCopy();
    frame = requestAnimationFrame(loop);
    shell.querySelector('.dive-story-close').focus({ preventScroll: true });
  };

  // Event Listeners
  shell.querySelector('.dive-story-close').addEventListener('click', closeStory);
  scroller.addEventListener('scroll', updateCopy, { passive: true });
  window.addEventListener('resize', () => { if (isOpen) resize(); });
  window.addEventListener('keydown', event => { if (isOpen && event.key === 'Escape') closeStory(); });
})();
