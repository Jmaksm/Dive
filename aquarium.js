/* This decorative aquarium experiment was generated with ChatGPT. Account data is supplied separately. */
window.createDiveAquarium = function createDiveAquarium(container) {
  const width = 43, height = 15;
  const waterChars = ['~', '.', ':', '+', '*', ' '];
  const fish = ['  /\\', '><(((o>', '  \\/'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, timer;

  function paint() {
    const grid = Array.from({length: height}, (_, y) => Array.from({length: width}, (_, x) => {
      const seed = (x * 37 + y * 53 + Math.floor(frame / 2) * 11) % 47;
      return { char: seed < 18 ? waterChars[(x + y + frame) % waterChars.length] : ' ', fish: false };
    }));
    const fishX = 17 + Math.round(Math.sin(frame / 9) * 2), fishY = 6;
    fish.forEach((line, y) => [...line].forEach((char, x) => {
      if (char !== ' ') grid[fishY + y][fishX + x] = { char, fish: true };
    }));
    const fragment = document.createDocumentFragment();
    grid.forEach((row, y) => {
      let fishRun = null;
      row.forEach(cell => {
        if (cell.fish) {
          if (!fishRun) { fishRun = document.createElement('span'); fishRun.className = 'aquarium-fish'; fragment.append(fishRun); }
          fishRun.append(document.createTextNode(cell.char));
        } else { fishRun = null; fragment.append(document.createTextNode(cell.char)); }
      });
      if (y < height - 1) fragment.append(document.createTextNode('\n'));
    });
    container.replaceChildren(fragment);
    frame++;
  }
  function start() { paint(); if (!reduceMotion.matches && !timer) timer = setInterval(paint, 800); }
  function stop() { clearInterval(timer); timer = null; }
  return { start, stop };
};

