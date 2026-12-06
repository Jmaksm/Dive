// The scroll-driven story was developed with ChatGPT and revised through user feedback.
(() => {
  const shell = document.getElementById('dive-story');
  const scroller = shell.querySelector('.dive-story-scroller');
  const canvas = shell.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const lines = [...shell.querySelectorAll('.dive-story-line')];
  const prompt = shell.querySelector('.dive-story-prompt');
  const progressBar = shell.querySelector('.dive-story-progress span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const words = lines.map(line => [...line.querySelectorAll('.story-word')]);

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
  let width = 0, height = 0, dpr = 1, frame = 0, isOpen = false;
  let progress = 0, finaleTimer = null, previousOverflow = '', previousFocus = null;
  function resize() {
    width = window.innerWidth; height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const smooth = (a,b,x) => { const t = Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
  function updateCopy() {
    const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    progress = Math.max(0,Math.min(1,scroller.scrollTop / max));
    progressBar.style.transform = `scaleX(${progress})`;
    // The scene stays fixed; scroll controls the timing rather than moving
    // the story through the viewport. Short groups of words appear together.
    const storyPosition = progress * lines.length;
    lines.forEach((line,i) => {
      const local = storyPosition - i;
      const enter = i === 0 ? 1 : smooth(.03,.2,local);
      // Passages stay in place and hand off through a gentle crossfade.
      const leaving = i === lines.length - 1 ? 0 : smooth(.80,1.18,local);
      line.style.opacity = String(enter * (1 - leaving));
      const chunkSize = 4;
      const chunkCount = Math.max(1, Math.ceil(words[i].length / chunkSize));
      words[i].forEach((word,j) => {
        const chunk = Math.floor(j / chunkSize);
        const start = .04 + (chunk / chunkCount) * .58;
        const shown = i === 0 && chunk === 0 ? 1 : smooth(start, start + .12, local);
        word.style.opacity = String(shown);
      });
    });
    prompt.style.opacity = progress > .035 ? '0' : '1';
    const finalWords = words[words.length - 1] || [];
    const finalWordVisible = Number(finalWords[finalWords.length - 1]?.style.opacity || 0) >= .98;
    if (progress >= .95 && finalWordVisible && !finaleTimer) finaleTimer = setTimeout(finishStory, 250);
    if ((!finalWordVisible || progress < .95) && finaleTimer) { clearTimeout(finaleTimer); finaleTimer = null; }
  }
  function drawOcean(now) {
    ctx.clearRect(0,0,width,height);
    ctx.globalAlpha=1;
    const time = reduced ? 0 : now / 1000;
    const seaLevel = height*.73;
    ctx.fillStyle='#0d0e12';ctx.fillRect(0,0,width,height);
    // One continuous row of ASCII forms a gently moving waterline.
    ctx.font='10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign='center';ctx.textBaseline='middle';
    const seaChars=['~','-','~',':','.', '~','='];
    for (let x=0, column=0; x<width; x+=10, column++) {
      const wave=Math.sin(x*.018-time*.65)*1.5;
      const shimmer=.33+.2*((Math.sin(x*.035-time*.8)+1)/2);
      ctx.fillStyle=`rgba(190,221,222,${shimmer})`;
      const symbol=seaChars[(column+Math.floor((Math.sin(x*.01-time*.4)+1)*1.5))%seaChars.length];
      ctx.fillText(symbol,x,seaLevel+wave);
    }
    const fontSize=Math.max(5,Math.min(6,width/106,height/95));
    const lineHeight=fontSize*1.12;
    const boatY=seaLevel-boat.length*lineHeight-1+(reduced?0:Math.sin(time*.65)*2.5);
    const sailingX=width*.5+(reduced?0:Math.sin(time*.18)*Math.min(width*.055,48));
    ctx.save();ctx.translate(sailingX,boatY);ctx.rotate(reduced?0:Math.sin(time*.45)*.008);
    ctx.textAlign='center';ctx.textBaseline='top';ctx.font=`${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.shadowColor='rgba(218,241,239,.25)';ctx.shadowBlur=5;ctx.fillStyle='rgba(242,249,246,.95)';
    boat.forEach((line,i)=>ctx.fillText(line,0,i*lineHeight));ctx.restore();
  }
  function finishStory() {
    finaleTimer=null;
    const finalWords = words[words.length - 1] || [];
    if (!isOpen || progress < .95 || Number(finalWords[finalWords.length - 1]?.style.opacity || 0) < .98) return;
    closeStory();
  }
  function loop(now) { if(!isOpen)return;drawOcean(now);frame=requestAnimationFrame(loop); }
  function closeStory() {
    if(!isOpen)return;
    clearTimeout(finaleTimer);finaleTimer=null;isOpen=false;cancelAnimationFrame(frame);
    shell.classList.add('is-leaving');document.body.style.overflow=previousOverflow;
    setTimeout(()=>{ if(!isOpen) {shell.hidden=true;shell.classList.remove('is-leaving');if(previousFocus) previousFocus.focus({preventScroll:true});} },reduced?0:1200);
  }
  window.openDiveStory = () => {
    if(isOpen)return;
    previousFocus=document.activeElement;previousOverflow=document.body.style.overflow;
    if(typeof switchView==='function') switchView('descent');
    window.scrollTo({top:0,behavior:'auto'});
    document.body.style.overflow='hidden';shell.hidden=false;shell.classList.remove('is-leaving');
    scroller.scrollTop=0;isOpen=true;resize();updateCopy();frame=requestAnimationFrame(loop);
    shell.querySelector('.dive-story-close').focus({preventScroll:true});
  };
  shell.querySelector('.dive-story-close').addEventListener('click',closeStory);
  scroller.addEventListener('scroll',updateCopy,{passive:true});
  window.addEventListener('resize',()=>{if(isOpen)resize()});
  window.addEventListener('keydown',event=>{if(isOpen && event.key==='Escape')closeStory()});
})();

