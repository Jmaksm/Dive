  const apiKey = ""; 

// Define the learning levels available on the sliders 
const LEVELS = [
      'Hardly heard of it',
      'Curious beginner',
      'Intermediate',
      'The frontier'
    ];

// Define the labels, descriptions, and colors for each depth stage    
const DEPTH_STAGE_METADATA = [
      {
        stageNumber: "Stage 01",
        zone: "The shallows",
        title: "First glimpses & intuition",
        description: "Clear, sunlit introductions that build mental models without drowning you in jargon.",
        palette: ["#f2d8ce", "#e5c3b5"]
      },
      {
        stageNumber: "Stage 02",
        zone: "Open sea",
        title: "Applying the concepts",
        description: "Structured frameworks and canonical texts that turn curiosity into real capability.",
        palette: ["#ece6d6", "#ded5c0"]
      },
      {
        stageNumber: "Stage 03",
        zone: "Getting deep",
        title: "Structural mastery",
        description: "Rigorous, comprehensive works where the underlying mechanics reveal their full beauty.",
        palette: ["#c5e0e2", "#a8cfd3"]
      },
      {
        stageNumber: "Stage 04",
        zone: "The frontier",
        title: "Edge of human knowledge",
        description: "Foundational treatises, modern syntheses, and open questions at the abyssal horizon.",
        palette: ["#cbd7e8", "#b2c4de"]
      }
    ];

	  // Store selected books for the example topics
    const CURATED_PRESETS = {
      "quantum physics": [
        { stageIndex: 0, title: "Seven Brief Lessons on Physics", author: "Carlo Rovelli", isbn: "9780399184413", pages: 96, reason: "Intuitive introduction to modern physics." },
        { stageIndex: 0, title: "Something Deeply Hidden", author: "Sean Carroll", isbn: "9781524743017", pages: 368, reason: "Explore quantum interpretations and measurement." },
        { stageIndex: 1, title: "QED: The Strange Theory of Light and Matter", author: "Richard P. Feynman", isbn: "9780691164090", pages: 192, reason: "Visualize light and matter." },
        { stageIndex: 1, title: "Quantum Mechanics: The Theoretical Minimum", author: "Leonard Susskind & Art Friedman", isbn: "9780465062904", pages: 384, reason: "Learn quantum mechanics through mathematics." },
        { stageIndex: 2, title: "Principles of Quantum Mechanics", author: "R. Shankar", isbn: "9780306447907", pages: 676, reason: "Build rigorous quantum foundations." },
        { stageIndex: 2, title: "Modern Quantum Mechanics", author: "J. J. Sakurai & Jim Napolitano", isbn: "9781108473224", pages: 566, reason: "Master symmetry and angular momentum." },
        { stageIndex: 3, title: "Quantum Computation and Quantum Information", author: "Michael A. Nielsen & Isaac L. Chuang", isbn: "9781107002173", pages: 702, reason: "Explore quantum computing and information." },
        { stageIndex: 3, title: "The Road to Reality", author: "Roger Penrose", isbn: "9780679776314", pages: 1136, reason: "Investigate the mathematics of reality." }
      ],
      "jazz piano": [
        { stageIndex: 0, title: "How to Listen to Jazz", author: "Ted Gioia", isbn: "9780465093472", pages: 272, reason: "Learn to listen to jazz." },
        { stageIndex: 0, title: "The Jazz Piano Book", author: "Mark Levine", isbn: "9780961470159", pages: 318, reason: "Build practical jazz piano skills." },
        { stageIndex: 1, title: "The Jazz Theory Book", author: "Mark Levine", isbn: "9781883217044", pages: 522, reason: "Connect harmony, chords, and improvisation." },
        { stageIndex: 1, title: "Metaphors for the Musician", author: "Randy Halberstadt", isbn: "9781883217129", pages: 320, reason: "Develop voicings and practice habits." },
        { stageIndex: 2, title: "Voicings for Jazz Keyboard", author: "Frank Mantooth", isbn: "9780793534852", pages: 88, reason: "Expand your jazz keyboard voicings." },
        { stageIndex: 2, title: "Thinking in Jazz", author: "Paul F. Berliner", isbn: "9780226043814", pages: 902, reason: "Understand how improvisers think." },
        { stageIndex: 3, title: "The Lydian Chromatic Concept of Tonal Organization", author: "George Russell", isbn: "9780970373908", pages: 276, reason: "Explore modal jazz foundations." },
        { stageIndex: 3, title: "Forward Motion", author: "Hal Galper", isbn: "9781883217419", pages: 168, reason: "Refine jazz phrasing and rhythm." }
      ],
      "roman law": [
        { stageIndex: 0, title: "SPQR: A History of Ancient Rome", author: "Mary Beard", isbn: "9781631492228", pages: 608, reason: "Explore Roman politics and society." },
        { stageIndex: 0, title: "Roman Law: A Very Short Introduction", author: "David Johnston", isbn: "9780198817666", pages: 160, reason: "Start with Roman legal foundations." },
        { stageIndex: 1, title: "The Institutes of Justinian", author: "Justinian I (trans. J.B. Moyle)", isbn: "9781584771746", pages: 256, reason: "Read Roman law’s foundational textbook." },
        { stageIndex: 1, title: "Roman Law in Context", author: "David Johnston", isbn: "9780521639613", pages: 170, reason: "See Roman law in context." },
        { stageIndex: 2, title: "Textbook on Roman Law", author: "Andrew Borkowski & Paul du Plessis", isbn: "9780198848011", pages: 448, reason: "Study legal reasoning and obligations." },
        { stageIndex: 2, title: "The Spirit of Roman Law", author: "Alan Watson", isbn: "9780820331652", pages: 264, reason: "Understand Roman law’s underlying logic." },
        { stageIndex: 3, title: "The Digest of Justinian (Vol. 1)", author: "ed. Alan Watson & Theodor Mommsen", isbn: "9780812216363", pages: 560, reason: "Read foundational Roman legal texts." },
        { stageIndex: 3, title: "A History of Roman Legal Science", author: "Fritz Schulz", isbn: "9780198251040", pages: 374, reason: "Trace legal science’s development." }
      ],
      "marine biology": [
        { stageIndex: 0, title: "The Soul of an Octopus", author: "Sy Montgomery", isbn: "9781451697728", pages: 272, reason: "Discover octopuses’ inner lives." },
        { stageIndex: 0, title: "The Sea Around Us", author: "Rachel Carson", isbn: "9780195069976", pages: 288, reason: "Explore the ocean through storytelling." },
        { stageIndex: 1, title: "Marine Biology: Function, Biodiversity, Ecology", author: "Jeffrey S. Levinton", isbn: "9780197552599", pages: 608, reason: "Connect marine organisms and ecosystems." },
        { stageIndex: 1, title: "The Extreme Life of the Sea", author: "Stephen R. Palumbi & Anthony R. Palumbi", isbn: "9780691169811", pages: 240, reason: "Discover survival in extreme seas." },
        { stageIndex: 2, title: "Biological Oceanography", author: "Charles B. Miller & Patricia A. Wheeler", isbn: "9781444333022", pages: 480, reason: "Study plankton and marine ecosystems." },
        { stageIndex: 2, title: "Deep-Sea Biology: A Natural History of Organisms at the Deep-Sea Floor", author: "John D. Gage & Paul A. Tyler", isbn: "9780521336659", pages: 524, reason: "Understand life on the seafloor." },
        { stageIndex: 3, title: "Dynamics of Marine Ecosystems", author: "Kenneth H. Mann & John R. N. Lazier", isbn: "9781405111188", pages: 512, reason: "Explore ocean dynamics and ecosystems." },
        { stageIndex: 3, title: "Marine Ecological Processes", author: "Ivan Valiela", isbn: "9780387280349", pages: 686, reason: "Study marine ecology and biogeochemistry." }
      ]
    };

    // Track the latest search and store the current application state
    let requestVersion = 0;
    let state = {
      view: 'descent',
      topic: 'Quantum Physics',
      currentLevel: 0,
      targetLevel: 2,
      books: [],
      isSearchResult: false,
      isLoading: false,
      bookcase: [],
      scrollProgress: 0
    };

  // Initialize the interface, animations, and default reading path
    document.addEventListener('DOMContentLoaded', async () => {
      loadBookcaseFromStorage();
      renderLevelSelectors();
      updateSwimSpanUI();
      initAsciiInteraction();
      initAsciiOceanEngine();
      initBookcaseOcean();
      initAsciiSurface();
      initAsciiCreatures();
      initHorizontalRoster();
      updateScrollAtmosphere();
      window.addEventListener('scroll', updateScrollAtmosphere, { passive: true });

      await fetchReadingPath(state.topic);
      if (window.DiveAccount) window.DiveAccount.start();
    });

    // Start with an empty bookcase and update its badge
    function loadBookcaseFromStorage() {
      
      state.bookcase = [];
      updateBookcaseBadge();
    }
    // Save the bookcase locally and notify the account module of changes
    function saveBookcaseToStorage() {
      try {
        localStorage.setItem('dive_ai_bookcase_v1', JSON.stringify(state.bookcase));
      } catch (e) {}
      updateBookcaseBadge();
      if (window.DiveAccount) window.DiveAccount.onLocalChange();
    }

    function updateBookcaseBadge() {
      const badge = document.getElementById('nav-bookcase-count');
      if (badge) badge.textContent = state.bookcase.length;
    }

    const asciiPointer = {x: -1000, y: -1000, active: false, revision: 0};

// Track the pointer position for the ASCII effect    
function initAsciiInteraction() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      window.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        asciiPointer.x = event.clientX;
        asciiPointer.y = event.clientY;
        asciiPointer.active = true;
        asciiPointer.revision++;
      }, {passive: true});
      const clear = () => {
        if (asciiPointer.active) { asciiPointer.active = false; asciiPointer.revision++; }
      };
      document.addEventListener('pointerleave', clear);
      window.addEventListener('blur', clear);
    }
    
    const asciiPalettes = [
      ['.', ',', "'", '`'],
      [':', ';', '-', '~'],
      ['~', '=', '+', '^', '/'],
      ['*', '+', 'x', 'o', '%'],
      ['#', '@', '&', '*', '%', 'W']
    ];

   // Select an ASCII character based on brightness and position
    function chooseAsciiGlyph(light, x, y) {
      const band = Math.min(asciiPalettes.length - 1, Math.max(0, Math.floor(light * asciiPalettes.length)));
      const palette = asciiPalettes[band];
      const seed = Math.abs(Math.imul(x + 11, 73) ^ Math.imul(y + 17, 151));
      return palette[seed % palette.length];
    }

    // Calculate a smooth ripple around the pointer
    function asciiCursorRipple(x, y, now) {
      if (!asciiPointer.active) return null;
      const dx = x - asciiPointer.x, dy = y - asciiPointer.y;
      const radius = 180;
      if (Math.abs(dx) > radius || Math.abs(dy) > radius) return null;
      const distance = Math.hypot(dx, dy);
      if (distance >= radius) return null;
      const t = 1 - distance / radius;
      
      const strength = t * t * (3 - 2 * t);
      const pulse = Math.sin(now * .0025 - distance * .045);
      const shift = strength * (3.5 + pulse * 1.5);
      return {dx: distance ? dx / distance * shift : 0,
              dy: distance ? dy / distance * shift : 0,
              strength};
    }

    // Draw the animated ASCII ocean and darken it with depth
    function initAsciiOceanEngine() {
      const canvas = document.getElementById('ascii-ocean-canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      let width = 0, height = 0, dpr = 1;
      let lastFrame = -Infinity;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function resize() {
        width = window.innerWidth; height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastFrame = -Infinity;
      }
      resize();
      window.addEventListener('resize', resize);
      const hash = (x, y) => {
        const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        return v - Math.floor(v);
      };
      function draw(now) {
        if (now - lastFrame < (reducedMotion ? 300 : 90)) { requestAnimationFrame(draw); return; }
        lastFrame = now;
        const time = reducedMotion ? 0 : now / 4500;
        const depth = state.view === 'bookcase' ? .9 : state.scrollProgress;
        
        
        const descent = state.view === 'bookcase' ? 1 : Math.max(0, Math.min(1, window.scrollY / (height * 1.82)));
        const easedDepth = descent * descent * (3 - 2 * descent);
        const bg = ctx.createLinearGradient(0, 0, 0, height);
        bg.addColorStop(0, lerpColor('#538ca6', '#03050f', easedDepth));
        bg.addColorStop(.48, lerpColor('#28677f', '#06213a', easedDepth));
        bg.addColorStop(1, lerpColor('#0c3b54', '#031626', easedDepth));
        ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
        const glow = ctx.createRadialGradient(width * .55, height * .76, 0, width * .55, height * .76, width * .6);
        glow.addColorStop(0, 'rgba(3, 171, 190, .27)'); glow.addColorStop(.45, 'rgba(0, 103, 150, .16)'); glow.addColorStop(1, 'rgba(0, 10, 35, 0)');
        ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
        const dx = width < 600 ? 8 : 9, dy = 12;
        ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let y = 0, row = 0; y < height; y += dy, row++) {
          for (let x = 0, col = 0; x < width; x += dx, col++) {
            const nx = x / width, ny = y / height;
            const noise = hash(col, row);
            const horizon = .63 + .085 * Math.sin(nx * 8 + time * .16) + .06 * Math.sin(nx * 17 - time * .22) + depth * .08;
            const ridge = Math.abs(ny - horizon);
            const swell = Math.sin(nx * 26 + ny * 20 - time * .7) * Math.cos(nx * 9 - ny * 19 + time * .3);
            let brightness = ny > horizon ? .25 + .18 * swell + .18 * noise : .012 + .035 * noise;
            brightness += Math.max(0, 1 - ridge / .055) * .75;
            brightness = Math.max(0, Math.min(1, brightness));
            if (ny < horizon - .1 && noise < .965) continue;
            if (brightness < .09 && noise < .9) continue;
            const base = brightness > .73 ? [245,239,209,.92]
              : brightness > .49 ? [126,236,229,.78]
              : brightness > .29 ? [59,190,205,.60]
              : brightness > .15 ? [38,129,161,.46] : [114,188,213,.31];
            const symbol = chooseAsciiGlyph(brightness, col, row);
            const px = x + dx / 2, py = y + dy / 2;
            const ripple = reducedMotion ? null : asciiCursorRipple(px, py, now);       
            const mix = (ripple?.strength || 0) * .28;
            const r = Math.round(base[0] + (167 - base[0]) * mix);
            const g = Math.round(base[1] + (243 - base[1]) * mix);
            const b = Math.round(base[2] + (241 - base[2]) * mix);
            const alpha = base[3] + (1 - base[3]) * mix;
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
            ctx.fillText(symbol, px + (ripple?.dx || 0), py + (ripple?.dy || 0));
          }
        }
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    }

   // Sample the bookcase image and render it as an underwater ASCII background
    function initBookcaseOcean() {
      const canvas = document.getElementById('ascii-bookcase-canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const source = new Image();
      const art = document.createElement('canvas');
      const artCtx = art.getContext('2d');
      const sampler = document.createElement('canvas');
      const sampleCtx = sampler.getContext('2d', {willReadFrequently:true});
      if (!artCtx || !sampleCtx) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = 0, height = 0, loaded = false, last = -Infinity, active = false;
      function build() {
        width = window.innerWidth; height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        art.width = Math.ceil(width); art.height = Math.ceil(height);
        if (!loaded) return;
        const ratio = Math.max(width / source.width, height / source.height);
        const sw = width / ratio, sh = height / ratio;
        const sx = (source.width - sw) / 2, sy = (source.height - sh) / 2;
        const dx = width < 600 ? 8 : 8, dy = 12;
        const cols = Math.ceil(width / dx), rows = Math.ceil(height / dy);
        sampler.width = cols; sampler.height = rows;
        sampleCtx.drawImage(source, sx, sy, sw, sh, 0, 0, cols, rows);
        const pixels = sampleCtx.getImageData(0, 0, cols, rows).data;
        artCtx.fillStyle = '#041420'; artCtx.fillRect(0, 0, width, height);
        artCtx.globalAlpha = .17;
        artCtx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);
        artCtx.globalAlpha = 1;
        artCtx.textAlign = 'center'; artCtx.textBaseline = 'middle';
        artCtx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
        for (let y=0; y<rows; y++) for (let x=0; x<cols; x++) {
          const i=(y*cols+x)*4;
          const r=pixels[i], g=pixels[i+1], b=pixels[i+2];
          const lum=.2126*r+.7152*g+.0722*b;
          if (lum < 15) continue;
          const char = chooseAsciiGlyph(lum / 255, x, y);
          const rr=Math.min(255,Math.round(r*1.05/16)*16);
          const gg=Math.min(255,Math.round(g*1.05/16)*16);
          const bb=Math.min(255,Math.round(b*1.05/16)*16);
          artCtx.fillStyle = `rgba(${rr},${gg},${bb},${(.38 + .34*lum/255).toFixed(2)})`;
          artCtx.fillText(char, x*dx+dx/2, y*dy+dy/2);
        }
      }
      source.onload = () => { loaded = true; build(); };
      source.src = 'images/bookcase-ocean.png';
      window.addEventListener('resize', build);
      build();
      function frame(now) {
        if (state.view !== 'bookcase') {
          if (active) {ctx.clearRect(0,0,width,height); active=false;}
          requestAnimationFrame(frame); return;
        }
        if (!loaded || now-last < (reduce ? 500 : 90)) {requestAnimationFrame(frame); return;}
        active = true; last = now;
        const t = reduce ? 0 : now/1000;
        ctx.clearRect(0,0,width,height);
        ctx.drawImage(art, 0, 0, width, height);
        const glow = ctx.createRadialGradient(width*.50+Math.sin(t*.35)*width*.04, height*.04, 0, width*.50, height*.10, width*.68);
        glow.addColorStop(0, 'rgba(118, 231, 239, .14)');
        glow.addColorStop(.5, 'rgba(39, 163, 185, .05)');
        glow.addColorStop(1, 'rgba(5, 32, 48, 0)');
        ctx.fillStyle = glow; ctx.fillRect(0,0,width,height);
        
        ctx.fillStyle = 'rgba(2, 12, 24, .48)'; ctx.fillRect(0, 0, width, height);
        ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        for(let i=0;i<34;i++) {
          const x=((i*137.3)%width)+Math.sin(t*.6+i)*7;
          const y=height-((i*113.7+t*(8+i%4))%height);
          ctx.fillStyle = `rgba(182, 246, 242, ${.12+(i%4)*.05})`;
          ctx.fillText(i%4===0?'o':i%3===0?'0':'.', x, y);
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

	  // Render the water surface in ASCII while keeping the sky clear
    function initAsciiSurface() {
      const canvas = document.getElementById('ascii-surface-canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const source = new Image();
      const sampler = document.createElement('canvas');
      const sampleContext = sampler.getContext('2d', { willReadFrequently: true });
      let width = 0, height = 0, sw = 0, sh = 0, sx = 0, sy = 0;
      let cols = 0, rows = 0, samples = [];
      let loaded = false, lastScroll = -1, lastView = '', lastWidth = 0, lastHeight = 0;
      let lastPointerRevision = -1, lastRippleFrame = -Infinity;
      const reduceSurfaceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function setup() {
        width = window.innerWidth; height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastWidth = width; lastHeight = height; lastScroll = -1;
        if (!loaded || !sampleContext) return;
        const imageRatio = source.width / source.height;
        const frameRatio = width / height;
        if (frameRatio < imageRatio) {
          sh = source.height; sw = source.height * frameRatio;
          sx = (source.width - sw) / 2; sy = 0;
        } else {
          sw = source.width; sh = source.width / frameRatio;
          sx = 0; sy = (source.height - sh) / 2;
        }
        cols = Math.ceil(width / 9); rows = Math.ceil(height / 13);
        sampler.width = cols; sampler.height = rows;
        sampleContext.drawImage(source, sx, sy, sw, sh, 0, 0, cols, rows);
        const data = sampleContext.getImageData(0, 0, cols, rows).data;
        samples = [];
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
          const imageY = sy + (y + .5) * sh / rows;
          const horizonY = source.height * (380 / 816);
          if (imageY < horizonY + 7 * sh / height) continue;
          const i = (y * cols + x) * 4;
          const luminance = .2126 * data[i] + .7152 * data[i+1] + .0722 * data[i+2];
          const char = chooseAsciiGlyph(luminance / 255, x, y);
          const warm = luminance > 205 && y > rows * .42;
          const color = warm ? '255, 232, 183' : (y > rows * .58 ? '149, 241, 248' : '216, 240, 255');
          const seed = (Math.imul(x + 13, 73856093) ^ Math.imul(y + 19, 19349663)) >>> 0;
          const sparkle = luminance > 80 && seed % 3 === 0;
          const phase = (seed % 6283) / 1000;
          samples.push({x, y, char, color, sparkle, phase, opacity: .14 + luminance / 255 * .3});
        }
      }
      source.onload = () => { loaded = true; setup(); };
      source.src = 'images/surface-ocean.png';
      window.addEventListener('resize', setup);
      function draw(now) {
        if (width !== lastWidth || height !== lastHeight) setup();
        const scroll = window.scrollY || 0;
        const surfaceVisible = loaded && state.view === 'descent' && scroll * .55 < height;
        const rippleFrame = surfaceVisible && !reduceSurfaceMotion && now - lastRippleFrame >= (asciiPointer.active ? 75 : 100);
        const pointerChanged = asciiPointer.revision !== lastPointerRevision;
        if (scroll !== lastScroll || state.view !== lastView || pointerChanged || rippleFrame) {
          lastScroll = scroll; lastView = state.view;
          lastPointerRevision = asciiPointer.revision; lastRippleFrame = now;
          ctx.clearRect(0, 0, width, height);
          if (loaded && state.view === 'descent') {
            const shift = Math.min(height * 1.1, scroll * .55);
            if (shift < height) {
              ctx.save();
              ctx.translate(0, -shift);
              ctx.filter = 'saturate(1.45) contrast(1.05)';
              ctx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);
              ctx.filter = 'none';
              ctx.fillStyle = 'rgba(2, 20, 45, .40)';
              ctx.fillRect(0, 0, width, height);
              const shade = ctx.createLinearGradient(0, 0, 0, height);
              shade.addColorStop(0, 'rgba(4, 20, 48, .22)');
              shade.addColorStop(.55, 'rgba(1, 32, 58, .06)');
              shade.addColorStop(1, 'rgba(0, 24, 48, .25)');
              ctx.fillStyle = shade; ctx.fillRect(0, 0, width, height);
              const sunlight = ctx.createRadialGradient(width * .58, height * .57, 0, width * .58, height * .57, width * .42);
              sunlight.addColorStop(0, 'rgba(255, 205, 137, .19)');
              sunlight.addColorStop(.42, 'rgba(255, 206, 163, .06)');
              sunlight.addColorStop(1, 'rgba(255, 206, 163, 0)');
              ctx.fillStyle = sunlight; ctx.fillRect(0, 0, width, height);
              ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              for (const point of samples) {
                const px = point.x * 9 + 4, py = point.y * 13 + 6; 
                
                const ripple = reduceSurfaceMotion ? null : asciiCursorRipple(px, py - shift, now);
                
                const wave = reduceSurfaceMotion ? 0 : (
                  Math.sin(point.x * .12 + point.y * .31 - now * .0018) +
                  Math.sin(point.x * .045 - point.y * .23 - now * .0011)
                ) * .5;
                const glint = !reduceSurfaceMotion && point.sparkle
                  ? Math.pow(Math.max(0, Math.sin(now * .0016 + point.phase)), 4)
                  : 0;
                const opacity = Math.min(.9, point.opacity + (ripple?.strength || 0) * .28 + Math.max(0, wave) * .12 + glint * .34);
                let glyph = point.char;
                if (glint > .5) glyph = point.char === '*' ? '+' : '*';
                else if (wave > .35) glyph = point.char === '~' ? '=' : '~';
                else if (wave < -.5) glyph = point.char === '.' ? ':' : '.';
                const waveDrift = reduceSurfaceMotion ? 0 : wave * 1.8;
                ctx.fillStyle = `rgba(${point.color}, ${opacity})`;
                ctx.fillText(glyph, px + waveDrift + (ripple?.dx || 0), py + (ripple?.dy || 0));
              }
              
              const progress = Math.min(1, shift / height);
              const blend = progress * progress * (3 - 2 * progress);
              const feather = height * (.38 + .4 * blend);
              const fadeT = Math.max(0, Math.min(1, (progress - .5) / .5));
              const opacity = 1 - fadeT * fadeT * (3 - 2 * fadeT);
              const mask = ctx.createLinearGradient(0, height - feather, 0, height);
              mask.addColorStop(0, `rgba(0, 0, 0, ${opacity})`);
              mask.addColorStop(.25, `rgba(0, 0, 0, ${opacity * .93})`);
              mask.addColorStop(.55, `rgba(0, 0, 0, ${opacity * .58})`);
              mask.addColorStop(.8, `rgba(0, 0, 0, ${opacity * .16})`);
              mask.addColorStop(1, 'rgba(0, 0, 0, 0)');
              ctx.globalCompositeOperation = 'destination-in';
              ctx.fillStyle = mask;
              ctx.fillRect(0, 0, width, height);
              ctx.restore();
            }
          }
        }
        requestAnimationFrame(draw);
      }
      setup();
      requestAnimationFrame(draw);
    }

    // Draw and animate the underwater creatures
    function initAsciiCreatures() {
      const canvas = document.getElementById('ascii-creatures-canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const sources = {
        blue: 'images/creature-blue.png',
        jelly: 'images/creature-jellyfish.png',
        angel: 'images/creature-angel.png'
      };
      const specs = {
        blue: { crop: [306, 0, 170, 91], cols: 39, rows: 18 },
        angel: { crop: [20, 164, 684, 472], cols: 48, rows: 30 },
        jelly: { crop: [192, 146, 875, 885], cols: 45, rows: 31 }
      };
      const sprites = {};
      let w = 0, h = 0, lastDraw = -Infinity;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function resize() {
        w = window.innerWidth; h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastDraw = -Infinity;
      }
      resize();
      window.addEventListener('resize', resize);
      Object.entries(sources).forEach(([kind, src]) => {
        const image = new Image();
        image.onload = () => {
          const {crop, cols, rows} = specs[kind];
          const buffer = document.createElement('canvas');
          buffer.width = cols; buffer.height = rows;
          const bctx = buffer.getContext('2d', { willReadFrequently: true });
          if (!bctx) return;
          bctx.drawImage(image, ...crop, 0, 0, cols, rows);
          const pixels = bctx.getImageData(0, 0, cols, rows).data;
          const points = [];
          for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
            const i = (y * cols + x) * 4;
            const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
            const brightness = Math.max(r, g, b);
            if (brightness < 33) continue;
            const power = Math.min(255, brightness * 1.25 + 12) / brightness;
            const color = `rgb(${Math.min(255, Math.round(r * power))},${Math.min(255, Math.round(g * power))},${Math.min(255, Math.round(b * power))})`;
            points.push({x, y, color, char: chooseAsciiGlyph(brightness / 255, x, y)});
          }
          sprites[kind] = {points, cols, rows};
        };
        image.src = src;
      });
      function creature(kind, x, y, displayWidth, phase, seconds, flip) {
        const sprite = sprites[kind];
        if (!sprite) return;
        const {points, cols, rows} = sprite;
        const dx = displayWidth / cols, dy = dx * 1.45;
        const float = reduce ? 0 : Math.sin(seconds * .8 + phase) * 5;
        const pulse = kind === 'jelly' && !reduce ? 1 + .025 * Math.sin(seconds * 1.05 + phase) : 1;
        ctx.save();
        ctx.translate(x, y + float);
        if (kind === 'jelly') ctx.rotate(-.22);
        ctx.scale(flip ? -1 : 1, pulse);
        ctx.font = `${Math.max(5, dx * 1.47)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.globalAlpha *= kind === 'jelly' ? .8 : .9;
        for (const point of points) {
          const px = (point.x - cols / 2) * dx;
          const py = (point.y - rows / 2) * dy;
          const tail = kind === 'jelly' ? Math.max(0, point.y / rows - .46) : Math.max(0, .37 - point.x / cols);
          const sway = reduce ? 0 : Math.sin(seconds * 1.5 + phase + point.y * .17) * tail * 5;
          ctx.fillStyle = point.color;
          ctx.fillText(point.char, px + sway, py);
        }
        ctx.restore();
      }
      function draw(now) {
        if (now - lastDraw < (reduce ? 300 : 45)) { requestAnimationFrame(draw); return; }
        lastDraw = now;
        ctx.clearRect(0, 0, w, h);
        const seconds = reduce ? 0 : now / 1000;
        const mobile = w < 700;
        const scale = mobile ? .64 : Math.min(1.1, w / 1300);
        const glide = reduce ? 0 : Math.sin(seconds * .24) * Math.min(w * .035, 48);
        const visibility = state.view === 'bookcase' ? .38 : Math.min(1, Math.max(0, (window.scrollY * .55 / h - .25) / .65));
        ctx.save();
        ctx.globalAlpha = visibility;
        creature('blue', w * .14 + glide, h * .32, 160 * scale, 0, seconds, false);
        creature('blue', w * .07 + glide * .8, h * .55, 118 * scale, 1.1, seconds, false);
        creature('blue', w * .22 + glide * 1.1, h * .68, 105 * scale, 2.4, seconds, false);
        creature('angel', w * .86 - glide * .65, h * .31, 200 * scale, 1.7, seconds, true);
        creature('jelly', w * .86 + glide * .35, h * .70, 158 * scale, .4, seconds, false);
        ctx.restore();
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    }
    
    function lerpColor(hex1, hex2, t) {
      const c1 = parseInt(hex1.slice(1), 16);
      const c2 = parseInt(hex2.slice(1), 16);
      const r1 = (c1 >> 16) & 255, g1 = (c1 >> 8) & 255, b1 = c1 & 255;
      const r2 = (c2 >> 16) & 255, g2 = (c2 >> 8) & 255, b2 = c2 & 255;
      const r = Math.round(r1 + (r2 - r1) * t);
      const g = Math.round(g1 + (g2 - g1) * t);
      const b = Math.round(b1 + (b2 - b1) * t);
      return `rgb(${r}, ${g}, ${b})`;
    }

// Update the page atmosphere and depth indicator as the user scrolls    
function updateScrollAtmosphere() {
      const root = document.documentElement;
      const gauge = document.getElementById('depth-gauge');
      const btnDescent = document.getElementById('nav-btn-descent');
      const btnBookcase = document.getElementById('nav-btn-bookcase');

      if (state.view === 'bookcase') {
        state.scrollProgress = 0.88;
        root.style.setProperty('--ink-primary', '#f4f6f0');
        root.style.setProperty('--ink-secondary', 'rgba(232, 242, 248, 0.78)');
        root.style.setProperty('--ink-muted', 'rgba(200, 224, 238, 0.6)');
        root.style.setProperty('--glass-bg', 'rgba(8, 24, 48, 0.55)');
        root.style.setProperty('--glass-border', 'rgba(186, 230, 253, 0.22)');
        return;
      }

      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));
      state.scrollProgress = progress;
      
      const isDeep = progress > 0.24;
      if (!isDeep) {
        root.style.setProperty('--ink-primary', '#f4f9f4');
        root.style.setProperty('--ink-secondary', 'rgba(224, 245, 245, 0.84)');
        root.style.setProperty('--ink-muted', 'rgba(180, 224, 228, 0.72)');
        root.style.setProperty('--glass-bg', 'rgba(9, 34, 52, 0.67)');
        root.style.setProperty('--glass-border', 'rgba(156, 228, 233, 0.23)');
        if (gauge) gauge.style.color = '#d6f9f6';
        btnDescent.classList.add('bg-[#14262e]', 'text-[#f8f7f2]');
        btnDescent.classList.remove('bg-white', 'text-slate-900');
        btnBookcase.style.color = '#f4fbf9';
      } else {
        root.style.setProperty('--ink-primary', '#f4f6f0');
        root.style.setProperty('--ink-secondary', 'rgba(232, 242, 248, 0.82)');
        root.style.setProperty('--ink-muted', 'rgba(200, 224, 238, 0.62)');
        root.style.setProperty('--glass-bg', 'rgba(8, 25, 48, 0.48)');
        root.style.setProperty('--glass-border', 'rgba(186, 230, 253, 0.2)');
        if (gauge) gauge.style.color = '#f4f6f0';
        btnDescent.classList.remove('bg-[#14262e]', 'text-[#f8f7f2]');
        btnDescent.classList.add('bg-white', 'text-slate-900');
        btnBookcase.style.color = '#f4f6f0';
      }

      const gaugeFill = document.getElementById('depth-gauge-progress');
      if (gaugeFill) {
        gaugeFill.style.height = `${Math.round(progress * 94)}%`;
      }

      const activeIdx = progress < 0.22 ? 0 : progress < 0.52 ? 1 : progress < 0.82 ? 2 : 3;
      document.querySelectorAll('.depth-node').forEach((btn, idx) => {
        const label = btn.querySelector('span:first-child');
        const dot = btn.querySelector('.node-dot');
        if (idx === activeIdx) {
          label.classList.remove('opacity-65', 'font-normal');
          label.classList.add('opacity-100', 'font-medium');
          dot.classList.add('scale-125', 'opacity-100');
          dot.classList.remove('opacity-50');
        } else {
          label.classList.add('opacity-65', 'font-normal');
          label.classList.remove('opacity-100', 'font-medium');
          dot.classList.remove('scale-125', 'opacity-100');
          dot.classList.add('opacity-50');
        }
      });
    }

    function scrollToMilestone(elementId) {
      const el = document.getElementById(elementId) || document.getElementById('descent-stages-container');
      if (!el) return;
      if (elementId.startsWith('stage-anchor-') && window.rosterNavigateTo) {
        window.rosterNavigateTo(el); return;
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function scrollToRosterEnd() {
      const stages = document.getElementById('stages-list');
      const last = stages && stages.lastElementChild;
      if (last && window.rosterNavigateTo && state.books.length) window.rosterNavigateTo(last);
      else scrollToMilestone('descent-stages-container');
    }

// Move the book roster horizontally as the user scrolls vertically    
function initHorizontalRoster() {
      const section = document.getElementById('descent-stages-container');
      const pin = document.getElementById('roster-stage-pin');
      const viewport = document.getElementById('roster-viewport');
      const track = document.getElementById('stages-list');
      const darkness = document.getElementById('roster-darkness');
      let overflow = 0, travel = 0, topOffset = 82, scheduled = false;
      function update() {
        scheduled = false;
        if (state.view !== 'descent' || !state.books.length || state.isLoading) {
          darkness.style.opacity = '0';
          return;
        }
        const bounds = section.getBoundingClientRect();
        const fraction = travel > 0 ? Math.min(1, Math.max(0, (topOffset - bounds.top) / travel)) : 0;
        track.style.transform = `translate3d(${-overflow * fraction}px, 0, 0)`;
        const resources = document.getElementById('resources-section');
        const extraDepth = resources && !resources.hidden
          ? Math.max(0, Math.min(1, (window.innerHeight * .85 - resources.getBoundingClientRect().top) / (window.innerHeight * .9)))
          : 0;
        const eased = extraDepth * extraDepth * (3 - 2 * extraDepth);
        darkness.style.opacity = String(.4 * fraction + .22 * eased);
      }
      function schedule() {
        if (!scheduled) {scheduled = true; requestAnimationFrame(update);}
      }
      function layout() {
        if (state.view !== 'descent' || !state.books.length || state.isLoading) {
          section.classList.add('roster-static');
          section.style.height = '';
          track.style.transform = '';
          darkness.style.opacity = '0';
          return;
        }
        section.classList.remove('roster-static');
        topOffset = window.innerWidth <= 640 ? 76 : 82;
        overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
        travel = overflow * 1.25;
        section.style.height = `${Math.max(240, window.innerHeight - topOffset) + travel}px`;
        schedule();
      }
      window.rosterNavigateTo = element => {
        if (!travel || !overflow) {section.scrollIntoView({behavior:'smooth'}); return;}
        const sectionTop = window.scrollY + section.getBoundingClientRect().top;
        const destination = Math.max(0, Math.min(overflow, element.offsetLeft - Math.max(16, viewport.clientWidth * .05)));
        window.scrollTo({top: sectionTop - topOffset + travel * destination / overflow, behavior:'smooth'});
      };
      window.refreshRoster = layout;
      window.addEventListener('scroll', schedule, {passive:true});
      window.addEventListener('resize', layout);
      new MutationObserver(() => requestAnimationFrame(layout)).observe(track, {childList:true});
      requestAnimationFrame(layout);
    }    

    // Update the sliders and labels to match the selected levels
    function renderLevelSelectors() {
      for (const [kind, value] of [['current', state.currentLevel], ['target', state.targetLevel]]) {
        const slider = document.getElementById(`${kind}-level-slider`);
        slider.value = String(value);
        slider.setAttribute('aria-valuetext', LEVELS[value]);
        slider.style.setProperty('--level-progress', `${value / 3 * 100}%`);
        document.getElementById(`${kind}-level-badge`).textContent = LEVELS[value];
      }
    }

    // Show the frontier message only when it is selected and visible books exist
    function updateFrontierVisibility() {
      const hasVisibleBooks = state.books.some(book => book.stageIndex >= state.currentLevel && book.stageIndex <= state.targetLevel);
      document.getElementById('frontier-footer').hidden = state.isLoading || state.targetLevel !== 3 || !hasVisibleBooks;
    }

    // Set the starting level without exceeding the target level
    function setCurrentLevel(id) {
      state.currentLevel = Math.min(state.targetLevel, Math.max(0, Math.min(3, Number(id))));
      renderLevelSelectors();
      updateSwimSpanUI();
      if (state.books.length > 0) {
        redistributeSearchStages();
        renderStages();
      }
      updateFrontierVisibility();
    }

    // Set the target level without going below the starting level
    function setTargetLevel(id) {
      state.targetLevel = Math.max(state.currentLevel, Math.max(0, Math.min(3, Number(id))));
      renderLevelSelectors();
      updateSwimSpanUI();
      if (state.books.length > 0) {
        redistributeSearchStages();
        renderStages();
      }
      updateFrontierVisibility();
    }

    // Redistribute catalog results when the selected level range changes
    function redistributeSearchStages() {
      if (!state.isSearchResult || !state.books.length) return;
      const span = state.targetLevel - state.currentLevel + 1;
      state.books.forEach((book, idx) => {
        book.stageIndex = state.currentLevel + Math.min(span - 1, Math.floor(idx * span / state.books.length));
        const saved = state.bookcase.find(item => getBookId(item) === getBookId(book));
        if (saved) {
          saved.stageZone = DEPTH_STAGE_METADATA[book.stageIndex].zone;
          saved.palette = DEPTH_STAGE_METADATA[book.stageIndex].palette;
        }
      });
      saveBookcaseToStorage();
    }

    // Update the visual summary of the selected depth range
    function updateSwimSpanUI() {
      const startPct = state.currentLevel * 25;
      const endPct = (state.targetLevel + 1) * 25;
      const widthPct = Math.max(25, endPct - startPct);

      const bar = document.getElementById('swim-span-bar');
      bar.style.marginLeft = `${startPct}%`;
      bar.style.width = `${widthPct}%`;

      const stageCount = state.targetLevel - state.currentLevel + 1;
      const startName = DEPTH_STAGE_METADATA[state.currentLevel].zone;
      const endName = DEPTH_STAGE_METADATA[state.targetLevel].zone;
      const summary = stageCount === 1
        ? `Focusing on ${startName}`
        : `Charting ${stageCount} depth stages from ${startName} to ${endName}`;

      document.getElementById('swim-span-summary').textContent = summary;
    }
    
    function selectQuickTopic(topic) {
      document.getElementById('topic-input').value = topic;
      state.topic = topic;
      fetchReadingPath(topic, true);
    }

    function handleTopicSubmit(e) {
      e.preventDefault();
      const inputVal = document.getElementById('topic-input').value.trim();
      if (!inputVal) return;
      state.topic = inputVal;
      fetchReadingPath(inputVal, true);
    }

    // Start a new path using curated books or an external search
    async function fetchReadingPath(topic, shouldScroll = false) {
      const requestId = ++requestVersion;
      const normalized = topic.trim().toLowerCase();
      state.topic = topic;
      state.books = [];
      state.isSearchResult = false;
      state.bookcase = [];
      document.getElementById('frontier-footer').hidden = true;
      document.getElementById('resources-section').hidden = true;
      saveBookcaseToStorage();
      if (state.view === 'bookcase') renderBookcase();
      document.getElementById('active-topic-label').textContent = topic;
      const statusEl = document.getElementById('api-status-indicator');

      if (shouldScroll) {
        const target = document.getElementById('descent-stages-container');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      
      if (CURATED_PRESETS[normalized]) {
        state.books = CURATED_PRESETS[normalized].map(b => ({ ...b }));
        state.isLoading = false;
        updateFrontierVisibility();
        statusEl.textContent = "Curated path + Open Library Covers";
        syncPathBooksToBookcase(state.books, topic);
        renderStages();
        enrichBooksWithOpenLibrary(state.books);
        return;
      }

      // This standalone file has no built-in API key. Search Open Library directly
      // unless a developer has explicitly configured a Gemini key.
      state.isLoading = true;
      statusEl.textContent = apiKey ? "Charting your path..." : "Searching Open Library...";
      renderLoadingSkeletons();
      if (!apiKey) {
        await fallbackToOpenLibrarySearch(topic, requestId);
        return;
      }

      try {
        const prompt = `Curate an authoritative, real, non-fiction/educational reading curriculum for learning "${topic}" across 4 progressive depth levels:
- stageIndex 0: Beginner / First Glimpses (accessible, intuitive overview)
- stageIndex 1: Intermediate / Applying Concepts (practical frameworks & canonical introductions)
- stageIndex 2: Advanced / Structural Mastery (comprehensive textbooks or deep-dive treatises)
- stageIndex 3: Frontier / Edge of Knowledge (seminal foundational works or cutting-edge synthesis)

Provide exactly 2 real, well-known published books per stage (8 books total).
CRITICAL: Every book MUST be a real published book with its genuine, accurate 13-digit ISBN (digits only, e.g. "9780393355949"), accurate author name, realistic page count, and a specific reason of at most five words why it fits that depth stage.`;

        const payload = {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  stageIndex: { type: "INTEGER" },
                  title: { type: "STRING" },
                  author: { type: "STRING" },
                  isbn: { type: "STRING" },
                  pages: { type: "INTEGER" },
                  reason: { type: "STRING" }
                },
                required: ["stageIndex", "title", "author", "isbn", "pages", "reason"]
              }
            }
          }
        };

        const response = await fetchWithBackoff(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }
        );

        const data = await response.json();
        if (requestId !== requestVersion) return;
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) throw new Error("Empty response from Gemini");

        const parsedBooks = JSON.parse(rawText).map(b => ({
          ...b,
          stageIndex: Math.min(3, Math.max(0, Number(b.stageIndex) || 0)),
          isbn: String(b.isbn || "").replace(/[^0-9X]/gi, '') || "9780140449136",
          pages: Number(b.pages) || 280
        }));

        state.books = parsedBooks;
        state.isLoading = false;
        statusEl.textContent = "Curated via Gemini & Open Library";
        updateFrontierVisibility();
        syncPathBooksToBookcase(state.books, topic);
        renderStages();
        enrichBooksWithOpenLibrary(state.books);

      } catch (err) {
        
        if (requestId !== requestVersion) return;
        await fallbackToOpenLibrarySearch(topic, requestId);
      }
    }

   // Retry failed requests with increasing delays
    async function fetchWithBackoff(url, options, retries = 3, delay = 1000) {
      for (let attempt = 0; attempt <= retries; attempt++) {
        try {
          const res = await fetch(url, options);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res;
        } catch (err) {
          if (attempt === retries) throw err;
          await new Promise(r => setTimeout(r, delay * Math.pow(2, attempt)));
        }
      }
    }

    // Search both public catalogs. Books without ISBNs are still valid results.
    async function searchJson(url) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
      } finally { clearTimeout(timer); }
    }

    // Search Open Library and Google Books, then use the first source with results
    async function fallbackToOpenLibrarySearch(topic, requestId) {
      const statusEl = document.getElementById('api-status-indicator');
      const encoded = encodeURIComponent(topic);
      const tasks = [
        searchJson(`https://openlibrary.org/search.json?q=${encoded}&fields=key,title,subtitle,author_name,isbn,subject,cover_i,number_of_pages_median&limit=20`)
          .then(data => ({ source: 'Open Library', books: (data.docs || []).filter(d => d.title && d.key).map(d => ({
            id: 'ol_' + String(d.key).replace(/[^a-zA-Z0-9_-]/g, ''),
            title: d.title, subtitle: d.subtitle || '', subjects: d.subject || [], author: d.author_name?.join(', ') || 'Author unknown',
            isbn: (d.isbn || []).find(x => /^978[0-9]{10}$|^979[0-9]{10}$/.test(x)) || (d.isbn || [])[0] || '',
            coverId: d.cover_i || null, pages: d.number_of_pages_median || null
          })) })),
        searchJson(`https://www.googleapis.com/books/v1/volumes?q=${encoded}&maxResults=20&printType=books`)
          .then(data => ({ source: 'Google Books', books: (data.items || []).filter(d => d.id && d.volumeInfo?.title).map(d => ({
            id: 'gb_' + String(d.id).replace(/[^a-zA-Z0-9_-]/g, ''),
            title: d.volumeInfo.title, subtitle: d.volumeInfo.subtitle || '', subjects: d.volumeInfo.categories || [], author: d.volumeInfo.authors?.join(', ') || 'Author unknown',
            isbn: d.volumeInfo.industryIdentifiers?.find(x => x.type === 'ISBN_13')?.identifier || d.volumeInfo.industryIdentifiers?.find(x => x.type === 'ISBN_10')?.identifier || '',
            pages: d.volumeInfo.pageCount || null
          })) }))
      ];
      
      // Respond as soon as a source has results. If both fail or are empty,
      // distinguish a failed connection from a confirmed empty search.
      const outcomes = tasks.map(task => task.then(value => ({ ok: true, ...value }), () => ({ ok: false })));
      try {
        const first = await Promise.any(outcomes.map(async outcome => {
          const result = await outcome;
          if (!result.ok || !result.books.length) throw new Error('No usable results');
          return result;
        }));
        if (requestId !== requestVersion) return;
        const books = first.books.slice(0, 8);
        const span = state.targetLevel - state.currentLevel + 1;
        state.books = books.map((book, idx) => ({
          ...book,
          stageIndex: state.currentLevel + Math.min(span - 1, Math.floor(idx * span / books.length)),
          reason: makeBookReason(book, topic)
        }));
        state.isSearchResult = true;
        state.isLoading = false;
        statusEl.textContent = `${first.source} results · levels not verified`;
        updateFrontierVisibility();
        syncPathBooksToBookcase(state.books, topic);
        renderStages();
      } catch (_) {
        const results = await Promise.all(outcomes);
        if (requestId !== requestVersion) return;
        state.isLoading = false;
        state.books = [];
        document.getElementById('frontier-footer').hidden = true;
        const couldNotCheckAll = results.some(result => !result.ok);
        statusEl.textContent = couldNotCheckAll ? 'Search unavailable' : 'No matches found';
        document.getElementById('stages-list').innerHTML = couldNotCheckAll
          ? `<div class="deep-water-glass rounded-3xl p-10 text-center max-w-xl mx-auto"><h3 class="font-serif text-3xl text-white">We couldn’t reach the book catalogs.</h3><p class="mt-3 text-sm text-sky-100/80">Check your internet connection and try again. Your search may still have results.</p><button type="button" onclick="handleTopicSubmit(event)" class="mt-5 px-5 py-2 rounded-full bg-white text-slate-900 text-sm">Try again</button></div>`
          : `<div class="deep-water-glass rounded-3xl p-10 text-center max-w-xl mx-auto"><h3 class="font-serif text-3xl text-white">No books found this time.</h3><p class="mt-3 text-sm text-sky-100/80">Try a broader topic or different wording.</p></div>`;
      }
    }

    // Generate concise, grounded labels from available catalog metadata.
    // They describe a subject or subtitle, not a verified difficulty level.
    function makeBookReason(book, topic) {
      const tidy = value => String(value || '').replace(/\s+/g, ' ').replace(/^[\s:;,\-–—]+|[\s:;,\-–—.]+$/g, '').trim();
      const titleTerms = new Set((`${topic} ${book.title || ''}`.toLowerCase().match(/[a-z0-9]{4,}/g) || []));
      const subjects = (Array.isArray(book.subjects) ? book.subjects : [])
        .filter(item => typeof item === 'string').map(tidy)
        .filter(item => item.length >= 4 && item.length <= 65 && !/^(accessible book|protected daisy|in library|fiction|nonfiction|open library staff picks)$/i.test(item))
        .map((value, index) => ({value, index, score: (value.toLowerCase().match(/[a-z0-9]{4,}/g) || []).filter(word => titleTerms.has(word)).length}))
        .sort((a, b) => b.score - a.score || a.index - b.index);
      const subtitle = tidy(book.subtitle);
      const subtitleWords = subtitle ? subtitle.split(/\s+/) : [];
      if (subtitleWords.length > 0 && subtitleWords.length <= 5) return subtitle + '.';
      const subject = subjects.find(item => item.score > 0) || subjects[0];
      if (subject) {
        const words = subject.value.split(/\s+/);
        const label = words.slice(0, 4).join(' ').replace(/[,:;\-–—]+$/, '');
        return `Explore ${label}${words.length > 4 ? '…' : '.'}`;
      }
      if (subtitleWords.length) return subtitleWords.slice(0, 5).join(' ') + '…';
      return 'Catalog details unavailable.';
    }

    function shortBookReason(reason) {
      const text = String(reason || '').replace(/\s+/g, ' ').trim();
      if (!text) return 'Catalog details unavailable.';
      const words = text.split(' ');
      return words.length <= 5 ? text : words.slice(0, 5).join(' ').replace(/[,:;.!?\-–—]+$/, '') + '…';
    }

    function getBookId(book) {
      return String(book.id || book.isbn || '').replace(/[^a-zA-Z0-9_-]/g, '');
    }

    // Add books from the selected stages to the current bookcase
    function syncPathBooksToBookcase(books, topic) {
      if (!Array.isArray(books) || books.length === 0) return;

      const existingByIsbn = new Map(state.bookcase.map(item => [getBookId(item), item]));

      let addedCount = 0;
      const now = Date.now();

      const filteredBooks = books.filter(book => {
        const sIdx = Number(book.stageIndex);
        return sIdx >= state.currentLevel && sIdx <= state.targetLevel;
      });
      const candidateBooks = filteredBooks;

      candidateBooks.forEach((book, idx) => {
        const cleanIsbn = String(book.isbn || '').replace(/[^0-9X]/gi, '');
        const bookId = getBookId(book);
        if (!bookId) return;

        const stageIdx = Math.min(3, Math.max(0, Number(book.stageIndex) || 0));
        const meta = DEPTH_STAGE_METADATA[stageIdx];

        if (!existingByIsbn.has(bookId)) {
          const newEntry = {
            id: bookId,
            isbn: cleanIsbn,
            coverId: book.coverId || null,
            title: book.title,
            author: book.author,
            pages: Number(book.pages) || null,
            topic: topic || state.topic,
            stageZone: meta ? meta.zone : "Open sea",
            status: 'reading',
            palette: meta ? meta.palette : ["#c5e0e2", "#a8cfd3"],
            addedAt: now - idx * 1000
          };
          state.bookcase.unshift(newEntry);
          existingByIsbn.set(bookId, newEntry);
          addedCount += 1;
        } else {
          const existing = existingByIsbn.get(bookId);
          if (!existing.pages && book.pages) existing.pages = Number(book.pages);
          if (!existing.topic && topic) existing.topic = topic;
        }
      });

      saveBookcaseToStorage();
      if (state.view === 'bookcase') {
        renderBookcase();
      }
      if (addedCount > 0) {
        showToast(`Added ${addedCount} book${addedCount === 1 ? '' : 's'} to your bookcase`);
      }
    }

    // Look up missing page counts using Open Library
    async function enrichBooksWithOpenLibrary(books) {
      const enrichmentVersion = requestVersion;
      let updatedAnyPageCount = false;
      for (const book of books) {
        if (enrichmentVersion !== requestVersion) return;
        try {
          const cleanIsbn = book.isbn.replace(/[^0-9X]/gi, '');
          const res = await fetch(`https://openlibrary.org/search.json?isbn=${cleanIsbn}&fields=title,author_name,isbn,number_of_pages_median&limit=1`);
          const data = await res.json();
          if (enrichmentVersion !== requestVersion) return;
          const hit = data?.docs?.[0];
          if (hit && hit.number_of_pages_median && !book.pages) {
            book.pages = hit.number_of_pages_median;
            const shelfBook = state.bookcase.find(b => b.isbn === cleanIsbn);
            if (shelfBook && !shelfBook.pages) {
              shelfBook.pages = book.pages;
              updatedAnyPageCount = true;
            }
          }
        } catch (_) {
          
        }
      }
      if (updatedAnyPageCount && enrichmentVersion === requestVersion) {
        saveBookcaseToStorage();
        if (state.view === 'bookcase') {
          renderBookcase();
        }
      }
    }

    
    
    
    function renderLoadingSkeletons() {
      const container = document.getElementById('stages-list');
      const activeIndices = [];
      for (let i = state.currentLevel; i <= state.targetLevel; i++) activeIndices.push(i);

      container.innerHTML = activeIndices.map(idx => {
        const meta = DEPTH_STAGE_METADATA[idx];
        return `
          <div class="text-center space-y-8 animate-pulse">
            <div class="space-y-2">
              <div class="text-xs uppercase tracking-[0.2em] text-sky-200/70">${meta.stageNumber} &middot; ${meta.zone}</div>
              <h3 class="font-serif text-3xl sm:text-4xl text-white">${meta.title}</h3>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
              ${[0, 1].map(() => `
                <div class="flex flex-col items-center">
                  <div class="w-44 h-64 rounded-lg bg-white/10 border border-white/15"></div>
                  <div class="h-4 w-36 bg-white/15 rounded mt-4"></div>
                  <div class="h-3 w-24 bg-white/10 rounded mt-2"></div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    function formatIsbnDisplay(isbn) {
      const clean = String(isbn || '').replace(/[^0-9X]/gi, '');
      if (clean.length === 13) {
        return `${clean.slice(0, 3)}-${clean.slice(3)}`;
      }
      return clean;
    }

    function isBookSaved(bookId) {
      return state.bookcase.some(b => getBookId(b) === bookId);
    }

    // Store selected channels for the example topics
    const selectedChannels = {
      'quantum physics': [
        ['PBS Space Time','UC7_gcs09iThXybpVgjHZ_7g'],
        ['ScienceClic English','UCWvq4kcdNI1r1jZKFw9TiUA'],
        ['Veritasium','UCHnyfMqiRRG1u-2MsSQLbXA']
      ],
      'jazz piano': [
        ['Open Studio','UCbEFvUhe-QuH9-0Ksno9dwA'],
        ['Aimee Nolte Music','UCZIB_p5AgVVdxgkYWHeUy-Q'],
        ['Jazz at Lincoln Center','UCP108sGgYT_TlG2YRColGcg']
      ],
      'roman law': [
        ['Historia Civilis','UCv_vLHiWVBh_FR9vbeuiY-A'],
        ['toldinstone','UCqBiWcuTF8IaLH7wBqnihsQ'],
        ['Toldinstone Footnotes','UCxpkNBSDdnmM5bE9stKQpXw']
      ],
      'marine biology': [
        ['NOAA Ocean Exploration','UCe_3CoEeinvPMze2u_aENBg'],
        ['Monterey Bay Aquarium','UCnM5iMGiKsZg-iOlIO2ZkdQ'],
        ['OceanX','UC3_H98ZINzMGlNOT_jg1HDw']
      ]
    };

    // Store additional resources for the example topics
    const selectedReadings = {
      'quantum physics': [
        {title:'Introduction to quantum physics', source:'OpenStax · textbook', url:'https://openstax.org/books/college-physics-2e/pages/29-introduction-to-quantum-physics'},
        {title:'Quantum Physics I', source:'MIT OpenCourseWare · course', url:'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/'},
        'Quantum mechanics'
      ],
      'jazz piano': [
        {title:'Introduction to chords', source:'musictheory.net · lesson', url:'https://www.musictheory.net/lessons/40'},
        {title:'Jazz education resources', source:'Jazz at Lincoln Center', url:'https://jazz.org/education/'},
        'Jazz piano'
      ],
      'roman law': ['Roman law','Corpus Juris Civilis','Institutes of Justinian'],
      'marine biology': [
        {title:'Ocean education', source:'NOAA · learning resources', url:'https://oceanservice.noaa.gov/education/for-students.html'},
        {title:'Marine science', source:'MBARI · research', url:'https://www.mbari.org/'},
        'Marine biology'
      ]
    };
    let resourceRequestVersion = -1;
    const CHANNEL_API_URL = 'https://dive-ai-channel-api.dive-ai.workers.dev';
    let channelRequestSequence = 0;
    function resourceApi(base, params) {
      const query = new URLSearchParams({...params, format:'json', origin:'*'});
      return searchJson(`${base}?${query}`);
    }
    function initials(name) {
      return String(name).split(/\s+/).filter(Boolean).slice(0,2).map(word => word[0].toUpperCase()).join('');
    }

   // Display up to three channel links and their available images
    function renderChannels(channels, topic) {
      const row = document.getElementById('channel-row');
      const note = document.getElementById('channel-note');
      const safe = channels.filter(c => /^UC[A-Za-z0-9_-]{22}$/.test(c.id) && c.name).slice(0,3);
      row.innerHTML = safe.map(c => {
        const picture = c.image && /^https:\/\/(upload\.wikimedia\.org|yt3\.ggpht\.com|yt3\.googleusercontent\.com)\//.test(c.image)
          ? `<img src="${escapeHtml(c.image)}" alt="" loading="lazy" onerror="this.remove()">` : '';
        return `<a class="channel-link" href="https://www.youtube.com/channel/${c.id}" target="_blank" rel="noopener noreferrer"><span class="channel-avatar" aria-hidden="true">${escapeHtml(initials(c.name))}${picture}</span><span class="channel-name">${escapeHtml(c.name)}</span><span class="channel-arrow" aria-hidden="true">↗</span></a>`;
      }).join('');
      const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(topic + ' educational channels')}`;
      note.innerHTML = safe.length >= 3 ? (topic.trim().toLowerCase() === 'roman law' ? 'Channels for historical context around Roman law.' : 'Selected channels to explore.') : `Couldn’t find three verified channel links for this topic. <a href="${searchUrl}" target="_blank" rel="noopener noreferrer">Explore channels on YouTube ↗</a>`;
    }

    // Display up to three additional learning resources
    function renderReadings(items, topic) {
      const row = document.getElementById('resource-row');
      const note = document.getElementById('resource-note');
      row.innerHTML = items.slice(0,3).map(item => {
        const title = typeof item === 'string' ? item : item.title;
        const label = typeof item === 'string' ? 'Wikipedia · article' : item.source;
        const url = typeof item === 'string'
          ? `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g,'_'))}` : item.url;
        if (!/^https:\/\/(en\.wikipedia\.org|ocw\.mit\.edu|openstax\.org|www\.musictheory\.net|jazz\.org|oceanservice\.noaa\.gov|www\.mbari\.org)\//.test(url)) return '';
        return `<a class="resource-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span class="resource-label">${escapeHtml(label)}</span><span class="resource-name">${escapeHtml(title)}</span><span class="resource-arrow" aria-hidden="true">↗</span></a>`;
      }).join('');
      const url = `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(topic)}`;
      note.innerHTML = items.length < 3 ? `Looking for more? <a href="${url}" target="_blank" rel="noopener noreferrer">Search Wikipedia ↗</a>` : 'Resources to help you find another way in.';
    }

  	// Find channel IDs through Wikipedia and Wikidata records
    async function findChannelRecords(topic) {
      const search = await resourceApi('https://en.wikipedia.org/w/api.php', {
        action:'query', generator:'search', gsrsearch:topic + ' YouTube channel', gsrnamespace:'0', gsrlimit:'30', prop:'pageprops|pageimages', piprop:'thumbnail', pithumbsize:'100'
      });
      const pages = Object.values(search.query?.pages || {}).sort((a,b) => (a.index||0)-(b.index||0));
      const ids = [...new Set(pages.map(p => p.pageprops?.wikibase_item).filter(Boolean))].slice(0,30);
      if (!ids.length) return [];
      const data = await resourceApi('https://www.wikidata.org/w/api.php', {action:'wbgetentities', ids:ids.join('|'), props:'claims'});
      const found = [];
      for (const page of pages) {
        const item = data.entities?.[page.pageprops?.wikibase_item];
        const channel = item?.claims?.P2397?.[0]?.mainsnak?.datavalue?.value;
        if (/^UC[A-Za-z0-9_-]{22}$/.test(String(channel || '')) && !found.some(v => v.id === channel)) {
          found.push({name:page.title, id:channel, image:page.thumbnail?.source || ''});
        }
        if (found.length === 3) break;
      }
      return found;
    }

    // Request channel pictures from the Cloudflare Worker
    async function youtubeChannelPictures(channels) {
      if (!CHANNEL_API_URL) return channels;
      const ids = channels.map(channel => channel.id).filter(id => /^UC[A-Za-z0-9_-]{22}$/.test(id));
      if (!ids.length) return channels;
      const response = await fetch(CHANNEL_API_URL, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ids})
      });
      if (!response.ok) throw new Error('Channel picture service unavailable');
      const data = await response.json();
      const images = new Map(Object.entries(data.images || {}));
      return channels.map(channel => ({...channel, image:images.get(channel.id) || channel.image || ''}));
    }

    // Load selected or discovered channels for the current topic
    async function loadTopicChannels(topic, version) {
      const sequence = ++channelRequestSequence;
      const current = () => version === requestVersion && sequence === channelRequestSequence;
      const curated = selectedChannels[topic.trim().toLowerCase()];
      let channels = curated ? curated.map(([name,id]) => ({name,id})) : [];
      if (!curated) {
        try {
          channels = await findChannelRecords(topic);
        } catch (_) { channels = []; }
      }
      if (current()) renderChannels(channels, topic);
      if (CHANNEL_API_URL && channels.length && current()) {
        try {
          channels = await youtubeChannelPictures(channels);
          if (current()) renderChannels(channels, topic);
        } catch (_) {
          
        }
      }
      return {connected:false, found:channels.length};
    }

    // Load supporting resources for the current search
    async function ensureResources(topic, version) {
      if (resourceRequestVersion === version) return;
      resourceRequestVersion = version;
      const section = document.getElementById('resources-section');
      const channelRow = document.getElementById('channel-row');
      const resourceRow = document.getElementById('resource-row');
      section.hidden = false;
      channelRow.innerHTML = '';
      resourceRow.innerHTML = '';
      document.getElementById('channel-note').textContent = 'Finding channels…';
      document.getElementById('resource-note').textContent = 'Finding resources…';
      const key = topic.trim().toLowerCase();
      loadTopicChannels(topic, version);
      if (selectedReadings[key]) {
        renderReadings(selectedReadings[key], topic);
      } else {
        resourceApi('https://en.wikipedia.org/w/api.php', {action:'query', list:'search', srsearch:topic, srlimit:'3'})
          .then(data => {
            if (version === requestVersion) renderReadings((data.query?.search || []).map(hit => hit.title).filter(Boolean), topic);
          }).catch(() => { if (version === requestVersion) renderReadings([], topic); });
      }
    }

    // Render the selected stages and their books
    function renderStages() {
      const container = document.getElementById('stages-list');
      const activeIndices = [];
      for (let i = state.currentLevel; i <= state.targetLevel; i++) {
        activeIndices.push(i);
      }

      container.innerHTML = activeIndices.map((stageIdx, renderOrder) => {
        const meta = DEPTH_STAGE_METADATA[stageIdx];
        const stageBooks = state.books.filter(b => b.stageIndex === stageIdx);
        const anchorId = `stage-anchor-${renderOrder}`;

        return `
          <div id="${anchorId}" class="scroll-mt-28">
            <!-- Stage Header (Styled like "Stage 02 - Open sea / Applying the concepts") -->
            <div class="text-center max-w-xl mx-auto mb-12">
              <div class="text-xs font-medium tracking-[0.16em] uppercase text-sky-200/85 mb-2">
                ${meta.stageNumber} &ndash; ${meta.zone}
              </div>
              <h3 class="font-serif text-3xl sm:text-5xl text-white font-normal tracking-tight">
                ${meta.title}
              </h3>
              <p class="mt-2.5 text-xs sm:text-sm text-sky-100/80 font-light leading-relaxed">
                ${state.isSearchResult ? 'Explore these catalog matches for your topic. Their difficulty has not been verified.' : meta.description}
              </p>
            </div>

            <!-- Floating Book Volumes Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 max-w-3xl mx-auto">
              ${stageBooks.length ? stageBooks.map((book, bIdx) => renderBookCard(book, meta, bIdx)).join('') : '<p class="col-span-full text-center text-sm text-sky-100/70">No books in this stage yet.</p>'}
            </div>
          </div>
        `;
      }).join('');

      if (state.books.length && !state.isLoading) ensureResources(state.topic, requestVersion);
      setTimeout(updateScrollAtmosphere, 60);
    }

    // Build a book card with its cover, details, and fallback artwork
    function renderBookCard(book, meta, idx) {
      const cleanIsbn = String(book.isbn || '').replace(/[^0-9X]/gi, '');
      const bookId = getBookId(book);
      const coverUrl = book.coverId ? `https://covers.openlibrary.org/b/id/${Number(book.coverId)}-M.jpg?default=false` : cleanIsbn ? `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-M.jpg?default=false` : '';
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${book.title} ${book.author} book`)}`;
      const saved = isBookSaved(bookId);
      const [c1, c2] = meta.palette;

      return `
        <article class="book-card flex flex-col items-center text-center group">
          <!-- Clickable Book Cover Volume (Opens Google Search in new tab) -->
          <a
            href="${googleSearchUrl}"
            target="_blank"
            rel="noopener noreferrer"
            title="Search '${escapeHtml(book.title)}' on Google"
            class="book-volume relative w-44 sm:w-48 h-64 sm:h-72 overflow-hidden block cursor-pointer select-none"
            style="background: linear-gradient(155deg, ${c1} 0%, ${c2} 100%);"
          >
            <!-- Painterly Gouache Cloth-Bound Fallback Cover -->
            <div class="painterly-fallback absolute inset-0 p-5 flex flex-col justify-between text-left text-[#1d2b30]">
              <div>
                <div class="font-serif text-xl leading-tight text-[#142227] line-clamp-3">${escapeHtml(book.title)}</div>
                <div class="text-[11px] text-[#2c4047]/80 mt-2 leading-snug line-clamp-2">${escapeHtml(book.author)}</div>
              </div>
              <!-- Soft Painted Horizon & Sun Disc -->
              <svg class="absolute inset-x-0 bottom-0 w-full h-32 pointer-events-none" viewBox="0 0 200 120" preserveAspectRatio="none">
                <circle cx="152" cy="36" r="15" fill="#fffdf5" opacity="0.72" />
                <path d="M0 78 Q55 58 115 76 T200 68 L200 120 L0 120 Z" fill="#1b343d" opacity="0.1" />
                <path d="M0 92 Q75 76 145 92 T200 86 L200 120 L0 120 Z" fill="#1b343d" opacity="0.18" />
              </svg>
              <div class="relative z-10 text-[9px] uppercase tracking-widest text-[#1d2b30]/60 font-semibold">
                ${cleanIsbn ? `ISBN ${formatIsbnDisplay(cleanIsbn)}` : 'Dive AI · Reading path'}
              </div>
            </div>

            <!-- Real Open Library Cover Image -->
            <img
              ${coverUrl ? `src="${coverUrl}"` : ''}
              alt="${escapeHtml(book.title)} cover"
              loading="lazy"
              onload="if(this.naturalWidth > 10){ this.style.opacity='1'; }"
              onerror="this.style.display='none';"
              class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 z-10" ${coverUrl ? '' : 'hidden'}
            />

            <!-- Subtle Hover Google Search Pill -->
            <div class="absolute inset-x-0 bottom-0 z-20 p-2.5 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span class="text-[11px] font-medium text-white flex items-center gap-1">
                <span>Search on Google</span>
                <span>&#8599;</span>
              </span>
            </div>
          </a>

          <!-- Book Metadata Below Volume -->
          <div class="mt-5 max-w-xs space-y-1.5">
            <a
              href="${googleSearchUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="font-serif text-xl sm:text-2xl text-[#f4f6f0] hover:text-sky-200 transition leading-snug block"
            >
              ${escapeHtml(book.title)}
            </a>

            <div class="text-xs text-sky-100/80 font-medium">
              ${escapeHtml(book.author)}
            </div>

            <!-- ISBN & Page Count Pills -->
            <div class="pt-1 flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-sky-200/80">
              ${cleanIsbn ? `<span class="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 font-mono">ISBN ${formatIsbnDisplay(cleanIsbn)}</span>` : ''}
              ${book.pages ? `<span class="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15">${Number(book.pages)} pp.</span>` : ''}
            </div>

            <p class="pt-1.5 text-xs text-sky-100/75 font-light leading-relaxed truncate max-w-xs" title="${escapeHtml(shortBookReason(book.reason))}">
              ${escapeHtml(shortBookReason(book.reason))}
            </p>

            <!-- Save to Bookcase Button -->
            <div class="pt-3">
              <button
                type="button"
                onclick='toggleBookInBookcase(${JSON.stringify({
                  id: bookId,
                  isbn: cleanIsbn,
                  coverId: book.coverId || null,
                  title: book.title,
                  author: book.author,
                  pages: book.pages,
                  topic: state.topic,
                  stageZone: meta.zone,
                  palette: meta.palette
                }).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;")})'
                class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  saved
                    ? 'bg-teal-300/25 text-teal-100 border border-teal-300/50 hover:bg-teal-300/35'
                    : 'bg-white/12 hover:bg-white/22 text-white border border-white/25'
                }"
              >
                ${saved
                  ? `<svg class="w-3.5 h-3.5 text-teal-300" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>In bookcase</span>`
                  : `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg><span>Add to bookcase</span>`
                }
              </button>
            </div>
          </div>
        </article>
      `;
    }

    // Switch between the learning path and bookcase views
    function switchView(viewName) {
      state.view = viewName;
      const descentEl = document.getElementById('view-descent');
      const bookcaseEl = document.getElementById('view-bookcase');
      const gaugeEl = document.getElementById('depth-gauge');
      const btnDescent = document.getElementById('nav-btn-descent');
      const btnBookcase = document.getElementById('nav-btn-bookcase');

      if (viewName === 'bookcase') {
        descentEl.classList.add('hidden');
        bookcaseEl.classList.remove('hidden');
        if (gaugeEl) gaugeEl.classList.add('sm:hidden');

        btnBookcase.classList.add('bg-white', 'text-slate-900', 'shadow-sm');
        btnBookcase.style.color = '#0f172a';
        btnDescent.classList.remove('bg-white', 'text-slate-900', 'bg-[#14262e]', 'text-[#f8f7f2]', 'shadow-sm');
        btnDescent.style.color = '#f4f6f0';

        renderBookcase();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        bookcaseEl.classList.add('hidden');
        descentEl.classList.remove('hidden');
        if (gaugeEl) gaugeEl.classList.remove('sm:hidden');

        btnBookcase.classList.remove('bg-white', 'text-slate-900', 'shadow-sm');
        btnDescent.classList.add('shadow-sm');
        btnDescent.style.color = '';

        if (state.books.length) renderStages();
        else if (state.isLoading) renderLoadingSkeletons();
      }
      updateScrollAtmosphere();
      if (window.refreshRoster) window.refreshRoster();
    }

    // Add or remove a book from the bookcase
    function toggleBookInBookcase(bookObj) {
      const existingIdx = state.bookcase.findIndex(b => getBookId(b) === getBookId(bookObj));
      if (existingIdx >= 0) {
        state.bookcase.splice(existingIdx, 1);
        showToast(`Removed "${bookObj.title}" from bookcase`);
      } else {
        state.bookcase.unshift({
          ...bookObj,
          status: 'reading',
          addedAt: Date.now()
        });
        showToast(`Saved "${bookObj.title}" to your bookcase`);
      }
      saveBookcaseToStorage();
      renderStages();
    }

    // Move a book between the reading and finished shelves
    function toggleBookFinishedStatus(bookId) {
      const item = state.bookcase.find(b => getBookId(b) === bookId);
      if (!item) return;
      item.status = item.status === 'finished' ? 'reading' : 'finished';
      saveBookcaseToStorage();
      renderBookcase();
      showToast(
        item.status === 'finished'
          ? `Moved "${item.title}" to Finished Shelf`
          : `Moved "${item.title}" back to Reading`
      );
    }

    // Remove a book and refresh the bookcase
    function removeBookFromBookcase(bookId) {
      const item = state.bookcase.find(b => getBookId(b) === bookId);
      state.bookcase = state.bookcase.filter(b => getBookId(b) !== bookId);
      saveBookcaseToStorage();
      renderBookcase();
      if (item) showToast(`Removed "${item.title}"`);
    }

    // Update the shelves and collection statistics
    function renderBookcase() {
      const readingBooks = state.bookcase.filter(b => b.status !== 'finished');
      const finishedBooks = state.bookcase.filter(b => b.status === 'finished');

      document.getElementById('stat-reading-count').textContent = readingBooks.length;
      document.getElementById('stat-finished-count').textContent = finishedBooks.length;
      document.getElementById('shelf-reading-badge').textContent = `${readingBooks.length} volume${readingBooks.length === 1 ? '' : 's'}`;
      document.getElementById('shelf-finished-badge').textContent = `${finishedBooks.length} volume${finishedBooks.length === 1 ? '' : 's'} completed`;

      
      const totalPagesRead = finishedBooks.reduce((sum, b) => sum + (Number(b.pages) || 0), 0);
      document.getElementById('preview-pages-read').textContent = totalPagesRead.toLocaleString();
      document.getElementById('preview-streak-days').textContent = finishedBooks.length;

      const latestTopic = (finishedBooks[0] || readingBooks[0])?.topic || state.topic;
      document.getElementById('preview-focus-topic').textContent = latestTopic;

      const readingGrid = document.getElementById('shelf-reading-grid');
      const finishedGrid = document.getElementById('shelf-finished-grid');

      if (readingBooks.length === 0) {
        readingGrid.innerHTML = `
          <div class="col-span-full deep-water-glass rounded-2xl p-8 text-center border border-dashed border-white/20">
            <p class="font-serif text-2xl text-white/90">Your reading tide is clear</p>
            <p class="text-xs sm:text-sm text-sky-200/70 mt-1">Explore the waters to gather books for your next voyage.</p>
            <button onclick="switchView('descent')" class="mt-4 px-5 py-2 rounded-full bg-white text-slate-900 text-xs font-medium hover:bg-sky-100 transition">
              Dive into a topic &rarr;
            </button>
          </div>
        `;
      } else {
        readingGrid.innerHTML = readingBooks.map(book => renderShelfItemCard(book, false)).join('');
      }

      if (finishedBooks.length === 0) {
        finishedGrid.innerHTML = `
          <div class="col-span-full deep-water-glass rounded-2xl p-8 text-center border border-dashed border-white/15">
            <p class="font-serif text-2xl text-white/85">No finished volumes yet</p>
            <p class="text-xs sm:text-sm text-sky-200/65 mt-1">Mark any book above as finished to shelve it here and tally your pages read.</p>
          </div>
        `;
      } else {
        finishedGrid.innerHTML = finishedBooks.map(book => renderShelfItemCard(book, true)).join('');
      }
    }

    // Build a card for a book on a shelf
    function renderShelfItemCard(book, isFinished) {
      const cleanIsbn = String(book.isbn || '').replace(/[^0-9X]/gi, '');
      const bookId = getBookId(book);
      const coverUrl = book.coverId ? `https://covers.openlibrary.org/b/id/${Number(book.coverId)}-M.jpg?default=false` : cleanIsbn ? `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-M.jpg?default=false` : '';
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${book.title} ${book.author} book`)}`;
      const [c1, c2] = book.palette || ["#c5e0e2", "#a8cfd3"];

      return `
        <div class="deep-water-glass rounded-2xl p-4 flex gap-4 items-start transition hover:border-sky-300/35 group shelf-item">
          <!-- Mini Book Cover (Clickable to Google Search) -->
          <a
            href="${googleSearchUrl}"
            target="_blank"
            rel="noopener noreferrer"
            title="Search '${escapeHtml(book.title)}' on Google"
            class="book-volume w-24 h-36 shrink-0 overflow-hidden relative block"
            style="background: linear-gradient(155deg, ${c1} 0%, ${c2} 100%);"
          >
            <div class="p-2.5 text-[#142227]">
              <div class="font-serif text-xs leading-tight line-clamp-3">${escapeHtml(book.title)}</div>
              <div class="text-[9px] text-[#2c4047] mt-1 line-clamp-2">${escapeHtml(book.author)}</div>
            </div>
            <img
              ${coverUrl ? `src="${coverUrl}"` : ''}
              alt="${escapeHtml(book.title)}"
              onload="if(this.naturalWidth > 10){ this.style.opacity='1'; }"
              onerror="this.style.display='none';"
              class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 z-10" ${coverUrl ? '' : 'hidden'}
            />
          </a>

          <!-- Details & Shelf Controls -->
          <div class="flex-1 min-w-0 flex flex-col justify-between shelf-details">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] uppercase tracking-wider text-sky-300/85 font-medium truncate">
                  ${escapeHtml(book.topic || 'General')} &middot; ${escapeHtml(book.stageZone || 'Open sea')}
                </span>
                <button
                  type="button"
                  onclick="removeBookFromBookcase('${bookId}')"
                  title="Remove from bookcase"
                  class="text-white/40 hover:text-rose-300 text-xs transition"
                >
                  &times;
                </button>
              </div>

              <a
                href="${googleSearchUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="font-serif text-lg text-white hover:text-sky-200 transition leading-snug line-clamp-2 mt-0.5 block shelf-title" title="${escapeHtml(book.title)}"
              >
                ${escapeHtml(book.title)}
              </a>
              <p class="text-xs text-sky-100/75 truncate mt-0.5">${escapeHtml(book.author)}</p>
              <p class="text-[10px] font-mono text-sky-200/60 mt-1">${cleanIsbn ? `ISBN ${formatIsbnDisplay(cleanIsbn)}` : 'ISBN unavailable'}${book.pages ? ` &middot; ${Number(book.pages)} pp.` : ''}</p>
            </div>

            <div class="pt-2 flex items-center gap-2 shelf-actions">
              <button
                type="button"
                onclick="toggleBookFinishedStatus('${bookId}')"
                class="px-3 py-1.5 rounded-full text-[11px] font-medium transition flex items-center gap-1.5 ${
                  isFinished
                    ? 'bg-white/10 hover:bg-white/20 text-sky-100 border border-white/15'
                    : 'bg-teal-300 text-slate-950 hover:bg-teal-200 shadow-sm'
                }"
              >
                ${isFinished
                  ? `<span>&larr; Move to Exploring</span>`
                  : `<svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Put on Finished shelf</span>`
                }
              </button>
            </div>
          </div>
        </div>
      `;
    }
  
    let toastTimer = null;

    // Show the temporary message
    function showToast(msg) {
      const banner = document.getElementById('toast-banner');
      const text = document.getElementById('toast-message');
      text.textContent = msg;
      banner.classList.remove('opacity-0', 'translate-y-3');
      banner.classList.add('opacity-100', 'translate-y-0');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        banner.classList.add('opacity-0', 'translate-y-3');
        banner.classList.remove('opacity-100', 'translate-y-0');
      }, 2600);
    }

    // Escape text before inserting it into HTML
    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
// Share the current path with the account module and restore saved progress
window.DiveAccountBridge = {
  snapshot() { return {topic: state.topic, currentLevel: state.currentLevel, targetLevel: state.targetLevel, bookcase: state.bookcase}; },
  async restore(saved) {
    if (!saved || !saved.topic) return;
    state.currentLevel = Math.max(0, Math.min(3, Number(saved.currentLevel) || 0));
    state.targetLevel = Math.max(state.currentLevel, Math.min(3, Number(saved.targetLevel) || 0));
    renderLevelSelectors(); updateSwimSpanUI();
    document.getElementById('topic-input').value = saved.topic;
    await fetchReadingPath(saved.topic);
    state.bookcase = Array.isArray(saved.bookcase) ? saved.bookcase : [];
    updateBookcaseBadge();
    if (state.view === 'bookcase') renderBookcase();
  },
  async reset() { state.currentLevel = 0; state.targetLevel = 2; renderLevelSelectors(); updateSwimSpanUI(); document.getElementById('topic-input').value = 'Quantum Physics'; await fetchReadingPath('Quantum Physics'); }
};
