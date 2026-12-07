(() => {
  // Ensure the top navigation bar exists before mounting account controls
  const nav = document.querySelector('#top-navbar nav');
  if (!nav) return;

  // Create an HTML-based ASCII fireworks particle animation inside a <pre> element */
  function createAsciiFireworks(preEl) {
    const W = 44; // Grid width in characters
    const H = 14; // Grid height in lines
    let timer = null;
    let rockets = [];
    let sparks = [];

    const palette = ['#ffd166', '#ff6b6b', '#4ecdc4', '#a8dadc', '#f7b267', '#c77dff', '#80ed99'];
    
    // Characters ordered from brightest/newest to dimmest
    const sparkChars = ['*', '✦', '✧', '+', '·', '.'];

    // Launch a new rocket from a random horizontal position at the bottom
    function spawnRocket() {
      rockets.push({
        x: 6 + Math.random() * (W - 12),
        y: H - 1,
        vy: -(0.75 + Math.random() * 0.45),
        targetY: 2 + Math.random() * 5,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }

    // Replace a detonated rocket with a burst of spark particles
    function explode(x, y, color) {
      const count = 18 + Math.floor(Math.random() * 10);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 0.35 + Math.random() * 0.85;
        sparks.push({
          x,
          y,
          
          // Horizontal velocity is scaled up to compensate for narrow monospace character aspect ratio
          vx: Math.cos(angle) * speed * 1.6,
          vy: Math.sin(angle) * speed * 0.85,
          life: 10 + Math.floor(Math.random() * 8),
          maxLife: 18,
          color
        });
      }
    }

    // Escape reserved HTML characters before injecting into innerHTML
    function escapeHtml(ch) {
      if (ch === '&') return '&amp;';
      if (ch === '<') return '&lt;';
      if (ch === '>') return '&gt;';
      return ch;
    }

    // Advances physics by one frame and renders the 2D character grid
    function tick() {
      if (Math.random() < 0.16 && rockets.length < 3) spawnRocket();

      const grid = Array.from({ length: H }, () => Array(W).fill(null));

      // Update ascending rockets
      rockets = rockets.filter(r => {
        r.y += r.vy;
        const gx = Math.round(r.x);
        const gy = Math.round(r.y);
        if (gy >= 0 && gy < H && gx >= 0 && gx < W) {
          grid[gy][gx] = { ch: '|', color: '#fff3b0' };
          if (gy + 1 < H) grid[gy + 1][gx] = { ch: ':', color: r.color };
        }
        if (r.y <= r.targetY) {
          explode(r.x, r.y, r.color);
          return false;
        }
        return true;
      });

      // Update falling sparks with gravity and air drag
      sparks = sparks.filter(s => {
        s.x += s.vx;
        s.y += s.vy;
        
        // Gravity
        s.vy += 0.045;
        
        // Drag
        s.vx *= 0.96;
        s.life--;

        const gx = Math.round(s.x);
        const gy = Math.round(s.y);
        if (s.life > 0 && gy >= 0 && gy < H && gx >= 0 && gx < W) {
          const ratio = 1 - s.life / s.maxLife;
          const idx = Math.min(sparkChars.length - 1, Math.floor(ratio * sparkChars.length));
          grid[gy][gx] = { ch: sparkChars[idx], color: s.color };
        }
        return s.life > 0;
      });

      // Serialize the 2D grid into colored HTML spans
      let html = '';
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const cell = grid[y][x];
          if (cell) {
            html += `<span style="color:${cell.color}">${escapeHtml(cell.ch)}</span>`;
          } else {
            html += ' ';
          }
        }
        if (y < H - 1) html += '\n';
      }
      preEl.innerHTML = html;
    }

    return {
      start() {
        if (timer) return;
        rockets = [];
        sparks = [];
        spawnRocket();
        setTimeout(spawnRocket, 250);
        tick();
        timer = setInterval(tick, 75);
      },
      stop() {
        clearInterval(timer);
        timer = null;
      }
    };
  }

  // DOM Injection: Navbar Controls & Modals:
  const controls = document.createElement('div');
  controls.className = 'dive-account-controls';
  controls.innerHTML = `<button id="dive-checkin" class="dive-account-control" type="button" hidden>I learned today</button>
    <button id="dive-streak-button" class="dive-account-control dive-aquarium-button" type="button" aria-label="Open your learning streak"><span class="dive-aquarium-mini" aria-hidden="true">✦*</span><span id="dive-streak-badge">0</span><span>days</span></button>
    <button id="dive-account-button" class="dive-account-control" type="button">Log in</button>`;
  nav.append(controls);

  // Authentication modal dialog (Log in, Sign up, Log out)
  const account = document.createElement('dialog');
  account.className = 'dive-account-dialog';
  account.setAttribute('aria-labelledby', 'dive-account-title');
  account.innerHTML = `<button class="dive-account-close" type="button" aria-label="Close">×</button>
    <h2 id="dive-account-title">Welcome back</h2>
    <div id="dive-account-logged-out"><p>Sign in to return to your learning path and streak.</p>
      <form id="dive-auth-form"><label for="dive-email">Email</label><input id="dive-email" type="email" autocomplete="email" required>
      <label for="dive-password">Password</label><input id="dive-password" type="password" autocomplete="current-password" minlength="6" required>
      <div class="dive-account-actions"><button type="submit">Log in</button><button id="dive-signup" type="button" class="secondary">Create account</button></div></form>
    </div><div id="dive-account-logged-in" hidden><p id="dive-account-email"></p><div class="dive-account-actions"><button id="dive-signout" type="button" class="secondary">Log out</button></div></div>
    <p id="dive-account-message" class="dive-account-message" role="status"></p>`;

  // Streak celebration modal dialog
  const streak = document.createElement('dialog');
  streak.className = 'dive-account-dialog';
  streak.setAttribute('aria-labelledby', 'dive-streak-title');
  streak.innerHTML = `<button class="dive-account-close" type="button" aria-label="Close">×</button>
    <div class="dive-streak-content">
      <h2 id="dive-streak-title">Your celebration</h2>
      <div class="dive-aquarium" style="background:#050b18;" role="img" aria-label="Animated ASCII fireworks celebrating your learning streak">
        <pre id="dive-aquarium-art" style="line-height:1.15;font-family:monospace;margin:0 auto;" aria-hidden="true"></pre>
      </div>
      <div class="dive-streak-number" id="dive-streak-number" style="font-size:1.35rem;line-height:1.35;margin-top:0.75rem;">0 days of your Quantum Physics dive, bravo!</div>
      <p class="dive-streak-dates" id="dive-streak-dates">Log in to start your streak</p>
    </div>`;

  document.body.append(account, streak);

  // Application State & Helpers:
  const fireworks = createAsciiFireworks(document.querySelector('#dive-aquarium-art'));
  const $ = id => document.getElementById(id);

  let client = null;
  let user = null;
  
  // Array of YYYY-MM-DD strings when user checked in
  let days = [];
  let hydration = false;
  let started = false;
  let saveTimer = null;
  let writeQueue = Promise.resolve();
  let authQueue = Promise.resolve();
  let generation = 0;

  const cfg = window.DIVE_SUPABASE || {};

  // Return local calendar date formatted as YYYY-MM-DD
  function localDay(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  // Add or subtract days from a YYYY-MM-DD string using noon to avoid DST boundary bugs
  function shiftDay(s, amount) {
    const [y, m, d] = s.split('-').map(Number);
    const value = new Date(y, m - 1, d + amount, 12);
    return localDay(value);
  }

  // Counts consecutive check-in days ending either today or yesterday
  function calculateStreak() {
    const set = new Set(days);
    const today = localDay();
    let date = set.has(today) ? today : shiftDay(today, -1);
    let count = 0;
    while (set.has(date)) {
      count++;
      date = shiftDay(date, -1);
    }
    return count;
  }

  // Format YYYY-MM-DD into a human-readable date
  function niceDate(date) {
    const [y, m, d] = date.split('-').map(Number);
    return new Date(y, m - 1, d, 12).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  // Resolve the current learning topic from the app bridge or DOM fallbacks
  function getActiveTopic() {
    const snapTopic = window.DiveAccountBridge?.snapshot?.().topic;
    const inputTopic = document.getElementById('topic-input')?.value?.trim();
    const labelTopic = document.getElementById('active-topic-label')?.textContent?.trim();
    return snapTopic || inputTopic || labelTopic || 'learning';
  }

  // Synchronize all UI badges, buttons, and modal labels with current state
  function refresh() {
    const count = user ? calculateStreak() : 0;
    const today = localDay();
    const topic = getActiveTopic();
    const dayWord = count === 1 ? 'day' : 'days';

    $('dive-streak-badge').textContent = count;
    $('dive-streak-number').textContent = `${count} ${dayWord} of your ${topic} dive, bravo!`;
    $('dive-streak-dates').textContent = !user
      ? 'Log in to start your streak'
      : days.length
        ? `${niceDate([...days].sort()[0])} – ${niceDate(today)}`
        : 'Your first day starts here';
    $('dive-account-button').textContent = user ? 'Account' : 'Log in';
    $('dive-account-logged-out').hidden = !!user;
    $('dive-account-logged-in').hidden = !user;
    $('dive-account-email').textContent = user?.email \vert{}\vert{} '';$('dive-checkin').hidden = !user;
    $('dive-checkin').disabled = days.includes(today

