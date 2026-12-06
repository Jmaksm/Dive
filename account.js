(() => {
  const nav = document.querySelector('#top-navbar nav');
  if (!nav) return;

  function createAsciiFireworks(preEl) {
    const W = 44;
    const H = 14;
    let timer = null;
    let rockets = [];
    let sparks = [];

    const palette = ['#ffd166', '#ff6b6b', '#4ecdc4', '#a8dadc', '#f7b267', '#c77dff', '#80ed99'];
    const sparkChars = ['*', '✦', '✧', '+', '·', '.'];

    function spawnRocket() {
      rockets.push({
        x: 6 + Math.random() * (W - 12),
        y: H - 1,
        vy: -(0.75 + Math.random() * 0.45),
        targetY: 2 + Math.random() * 5,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }

    function explode(x, y, color) {
      const count = 18 + Math.floor(Math.random() * 10);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 0.35 + Math.random() * 0.85;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed * 1.6,
          vy: Math.sin(angle) * speed * 0.85,
          life: 10 + Math.floor(Math.random() * 8),
          maxLife: 18,
          color
        });
      }
    }

    function escapeHtml(ch) {
      if (ch === '&') return '&amp;';
      if (ch === '<') return '&lt;';
      if (ch === '>') return '&gt;';
      return ch;
    }

    function tick() {
      if (Math.random() < 0.16 && rockets.length < 3) spawnRocket();

      const grid = Array.from({ length: H }, () => Array(W).fill(null));

      // Update rockets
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

      // Update sparks
      sparks = sparks.filter(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045; // gravity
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

      // Render HTML frame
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

  const controls = document.createElement('div');
  controls.className = 'dive-account-controls';<button id="dive-checkin" class="dive-account-control" type="button" style="display:flex;flex-direction:column;align-items:center;line-height:1.15;padding-top:5px;padding-bottom:5px;" hidden><span>I showed up today</span><span style="font-size:0.65rem;opacity:0.78;font-weight:400;">(even if hardly ;)</span></button>
  controls.innerHTML = `
    <button id="dive-streak-button" class="dive-account-control dive-aquarium-button" type="button" aria-label="Open your learning streak"><span class="dive-aquarium-mini" aria-hidden="true">✦*</span><span id="dive-streak-badge">0</span><span>days</span></button>
    <button id="dive-account-button" class="dive-account-control" type="button">Log in</button>`;
  nav.append(controls);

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

  const fireworks = createAsciiFireworks(document.querySelector('#dive-aquarium-art'));
  const $ = id => document.getElementById(id);
  let client = null, user = null, days = [], hydration = false, started = false, saveTimer = null, writeQueue = Promise.resolve(), authQueue = Promise.resolve(), generation = 0;
  const cfg = window.DIVE_SUPABASE || {};

  function localDay(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
  function shiftDay(s, amount) { const [y,m,d] = s.split('-').map(Number); const value = new Date(y,m-1,d+amount,12); return localDay(value); }
  function calculateStreak() {
    const set = new Set(days), today = localDay();
    let date = set.has(today) ? today : shiftDay(today, -1), count = 0;
    while (set.has(date)) { count++; date = shiftDay(date, -1); }
    return count;
  }
  function niceDate(date) { const [y,m,d] = date.split('-').map(Number); return new Date(y,m-1,d,12).toLocaleDateString(undefined, {year:'numeric',month:'short',day:'numeric'}); }

  function getActiveTopic() {
    const snapTopic = window.DiveAccountBridge?.snapshot?.().topic;
    const inputTopic = document.getElementById('topic-input')?.value?.trim();
    const labelTopic = document.getElementById('active-topic-label')?.textContent?.trim();
    return snapTopic || inputTopic || labelTopic || 'learning';
  }

  function refresh() {
    const count = user ? calculateStreak() : 0, today = localDay();
    const topic = getActiveTopic();
    const dayWord = count === 1 ? 'day' : 'days';

    $('dive-streak-badge').textContent = count;
    $('dive-streak-number').textContent = `${count} ${dayWord} of your ${topic} dive, bravo!`;
    $('dive-streak-dates').textContent = !user ? 'Log in to start your streak' : days.length ? `${niceDate([...days].sort()[0])} – ${niceDate(today)}` : 'Your first day starts here';
    $('dive-account-button').textContent = user ? 'Account' : 'Log in';
    $('dive-account-logged-out').hidden = !!user;
    $('dive-account-logged-in').hidden = !user;
    $('dive-account-email').textContent = user?.email || '';
    $('dive-checkin').hidden = !user;
    $('dive-checkin').disabled = days.includes(today);
    $('dive-checkin').innerHTML = days.includes(today)
  ? '<span>Showed up today ✓</span><span style="font-size:0.65rem;opacity:0.78;font-weight:400;">(even if hardly ;)</span>'
  : '<span>I showed up today</span><span style="font-size:0.65rem;opacity:0.78;font-weight:400;">(even if hardly ;)</span>';
  }

  function message(text) { $('dive-account-message').textContent = text; }
  function configured() { return !!(cfg.url && cfg.publishableKey && window.supabase); }
  function profile(snapshot, id) { return {user_id:id, topic:snapshot.topic, current_level:snapshot.currentLevel, target_level:snapshot.targetLevel, bookcase:snapshot.bookcase, updated_at:new Date().toISOString()}; }
  function queueSave(snapshot, id) {
    writeQueue = writeQueue.catch(() => {}).then(async () => {
      const { error } = await client.from('dive_profiles').upsert(profile(snapshot, id));
      if (error) throw error;
    }).catch(error => { console.error('Dive account save failed', error); if (user?.id === id) message('Could not save your bookcase. Please check your connection.'); });
  }
  async function loadUser(nextUser) {
    const current = ++generation; clearTimeout(saveTimer); saveTimer = null;
    if (user && nextUser?.id !== user.id) await writeQueue;
    if (current !== generation) return;
    user = nextUser; days = []; hydration = true; refresh();
    if (!user) { await window.DiveAccountBridge.reset(); if (current === generation) hydration = false; return; }
    const id = user.id;
    try {
      const [p, d] = await Promise.all([client.from('dive_profiles').select('*').eq('user_id',id).maybeSingle(), client.from('dive_learning_days').select('learning_date').eq('user_id',id)]);
      if (p.error) throw p.error; if (d.error) throw d.error;
      if (current !== generation) return;
      days = (d.data || []).map(row => row.learning_date);
      if (p.data) await window.DiveAccountBridge.restore({topic:p.data.topic, currentLevel:p.data.current_level, targetLevel:p.data.target_level, bookcase:p.data.bookcase});
      else queueSave(window.DiveAccountBridge.snapshot(), id);
      if (current === generation) { hydration = false; refresh(); }
    } catch (error) {
      console.error('Dive account load failed', error);
      hydration = true; message('Could not load your saved account. Please check setup and try again.');
      account.showModal();
    }
  }
  async function authenticate(signup) {
    if (!configured() || !client) { message('Account setup is not finished yet. Please try again later.'); return; }
    const email = $('dive-email').value.trim(), password = $('dive-password').value;
    if (!email || password.length < 6 || !$('dive-email').validity.valid) { message('Enter a valid email and a password of at least six characters.'); return; }
    message(signup ? 'Creating your account…' : 'Signing you in…');
    let result;
    try {
      result = signup ? await client.auth.signUp({email,password,options:{emailRedirectTo:location.origin + location.pathname}}) : await client.auth.signInWithPassword({email,password});
    } catch (error) { message('Could not connect. Please try again.'); return; }
    if (result.error) { message(result.error.message); return; }
    $('dive-password').value = '';
    if (signup && !result.data.session) { message('Check your email to confirm your account, then log in.'); return; }
    message(''); account.close();
  }
  $('dive-account-button').addEventListener('click', () => { message(''); account.showModal(); });
  $('dive-auth-form').addEventListener('submit', event => { event.preventDefault(); authenticate(false); });
  $('dive-signup').addEventListener('click', () => authenticate(true));
  $('dive-signout').addEventListener('click', async () => { clearTimeout(saveTimer); if (user && !hydration) queueSave(window.DiveAccountBridge.snapshot(), user.id); await writeQueue; const {error} = await client.auth.signOut(); if(error) message(error.message); else { message(''); account.close(); } });
  $('dive-streak-button').addEventListener('click', () => { refresh(); streak.showModal(); fireworks.start(); });
  streak.addEventListener('close', () => fireworks.stop());
  [account,streak].forEach(dialog => dialog.querySelector('.dive-account-close').addEventListener('click', () => dialog.close()));
  $('dive-checkin').addEventListener('click', async () => {
    if (!user || days.includes(localDay())) return;
    const id = user.id, date = localDay(); $('dive-checkin').disabled = true;
    const {error} = await client.from('dive_learning_days').insert({user_id:id,learning_date:date});
    if (error && error.code !== '23505') { $('dive-checkin').disabled = false; message('Could not save today. Please try again.'); account.showModal(); return; }
    if (user?.id === id) { days.push(date); refresh(); }
  });
  window.DiveAccount = {
    async start() {
      if (started) return; started = true; refresh();
      if (!configured()) return;
      client = window.supabase.createClient(cfg.url, cfg.publishableKey);
      client.auth.onAuthStateChange((event, session) => {
        if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          const next = session?.user || null;
          if (event === 'INITIAL_SESSION' && !next) return;
          if (next?.id === user?.id && event !== 'INITIAL_SESSION') return;
          setTimeout(() => { authQueue = authQueue.then(() => loadUser(next)).catch(error => console.error('Dive account state failed', error)); }, 0);
        }
      });
    },
    onLocalChange() {
      refresh();
      if (!user || hydration) return;
      clearTimeout(saveTimer);
      const id = user.id;
      saveTimer = setTimeout(() => { if (user?.id === id && !hydration) queueSave(window.DiveAccountBridge.snapshot(),id); }, 700);
    }
  };
})();
