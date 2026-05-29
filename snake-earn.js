/**
 * Мини-змейка в магазине: набери 20 очков → +66 XP
 */
const SnakeEarn = (() => {
  const TARGET = 20;
  const TICK_MS_START = 175;
  const TICK_MS_MIN = 130;
  const COLS = 16;
  const ROWS = 20;

  let canvas;
  let ctx;
  let scoreEl;
  let overlayEl;
  let onWin = null;
  let cols = COLS;
  let rows = ROWS;
  let cell = 16;
  let snake;
  let dir;
  let nextDir;
  let food;
  let score;
  let running;
  let gameOver;
  let loopId;
  let lastTick;
  let touchStart = null;

  function init({ canvas: c, scoreEl: s, overlayEl: o, onWin: win }) {
    canvas = c;
    scoreEl = s;
    overlayEl = o;
    onWin = win;
    ctx = canvas.getContext("2d");
    bindControls();
  }

  function bindControls() {
    if (canvas.dataset.snakeBound) return;
    canvas.dataset.snakeBound = "1";

    canvas.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          touchStart = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          };
        }
      },
      { passive: true }
    );

    canvas.addEventListener(
      "touchend",
      (e) => {
        if (!touchStart || !e.changedTouches.length) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStart.x;
        const dy = t.clientY - touchStart.y;
        touchStart = null;
        if (Math.hypot(dx, dy) < 24) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          setDir(dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 });
        } else {
          setDir(dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 });
        }
        e.preventDefault();
      },
      { passive: false }
    );

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-snake-dir]");
      if (!btn || !canvas?.offsetParent) return;
      const d = btn.dataset.snakeDir;
      const map = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 },
      };
      if (map[d]) setDir(map[d]);
    });

    window.addEventListener("keydown", (e) => {
      if (!running && !gameOver) return;
      if (!canvas?.closest(".earn-panel--open")) return;
      const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      };
      if (map[e.key]) {
        e.preventDefault();
        setDir(map[e.key]);
      }
    });
  }

  function setDir(d) {
    if (!running || gameOver) return;
    if (d.x === -dir.x && d.y === -dir.y) return;
    nextDir = d;
  }

  function resize() {
    if (!canvas) return;
    const wrap = canvas.parentElement;
    const maxW = wrap.clientWidth || 320;
    const maxH = Math.min(window.innerHeight * 0.42, 380);
    cell = Math.floor(Math.min(maxW / cols, maxH / rows));
    cell = Math.max(14, Math.min(cell, 22));
    canvas.width = cols * cell;
    canvas.height = rows * cell;
    draw();
  }

  function resetGame() {
    const midX = Math.floor(cols / 2);
    const midY = Math.floor(rows / 2);
    snake = [
      { x: midX, y: midY },
      { x: midX - 1, y: midY },
      { x: midX - 2, y: midY },
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    running = true;
    gameOver = false;
    placeFood();
    updateScore();
    setOverlay("");
    resize();
    lastTick = performance.now();
    if (loopId) cancelAnimationFrame(loopId);
    loopId = requestAnimationFrame(loop);
  }

  function placeFood() {
    const free = [];
    const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (!occupied.has(`${x},${y}`)) free.push({ x, y });
      }
    }
    food = free[Math.floor(Math.random() * free.length)] || { x: 0, y: 0 };
  }

  function updateScore() {
    if (scoreEl) scoreEl.textContent = String(score);
  }

  function setOverlay(text, className = "") {
    if (!overlayEl) return;
    overlayEl.textContent = text;
    overlayEl.className = "snake-overlay" + (text ? ` ${className}` : " hidden");
  }

  function getTickMs() {
    const speedup = Math.floor(score / 12) * 6;
    return Math.max(TICK_MS_MIN, TICK_MS_START - speedup);
  }

  function loop(now) {
    loopId = requestAnimationFrame(loop);
    if (!running) {
      draw();
      return;
    }
    if (now - lastTick >= getTickMs()) {
      lastTick = now;
      step();
    }
    draw();
  }

  function step() {
    dir = nextDir;
    const head = {
      x: snake[0].x + dir.x,
      y: snake[0].y + dir.y,
    };

    if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows) {
      endGame(false);
      return;
    }
    if (snake.some((s) => s.x === head.x && s.y === head.y)) {
      endGame(false);
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score++;
      updateScore();
      if (score >= TARGET) {
        running = false;
        gameOver = true;
        setOverlay("20! +66 XP 🎉", "snake-overlay--win");
        draw();
        if (onWin) onWin();
        return;
      }
      placeFood();
    } else {
      snake.pop();
    }
  }

  function endGame(won) {
    running = false;
    gameOver = true;
    if (!won) {
      setOverlay("Ой! Заново?", "snake-overlay--lose");
    }
    draw();
  }

  function draw() {
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = "#1a2a1a";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= cols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cell, 0);
      ctx.lineTo(x * cell, h);
      ctx.stroke();
    }
    for (let y = 0; y <= rows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cell);
      ctx.lineTo(w, y * cell);
      ctx.stroke();
    }

    ctx.fillStyle = "#ff5252";
    ctx.beginPath();
    ctx.arc(
      food.x * cell + cell / 2,
      food.y * cell + cell / 2,
      cell * 0.35,
      0,
      Math.PI * 2
    );
    ctx.fill();

    snake.forEach((seg, i) => {
      const pad = i === 0 ? 1 : 2;
      ctx.fillStyle = i === 0 ? "#7fff7f" : "#55cc55";
      ctx.fillRect(
        seg.x * cell + pad,
        seg.y * cell + pad,
        cell - pad * 2,
        cell - pad * 2
      );
      if (i === 0) {
        ctx.fillStyle = "#1a3a1a";
        const eye = cell * 0.15;
        ctx.fillRect(seg.x * cell + cell * 0.3, seg.y * cell + cell * 0.35, eye, eye);
        ctx.fillRect(seg.x * cell + cell * 0.55, seg.y * cell + cell * 0.35, eye, eye);
      }
    });
  }

  function start() {
    if (!canvas) return;
    resetGame();
  }

  function stop() {
    running = false;
    if (loopId) {
      cancelAnimationFrame(loopId);
      loopId = null;
    }
  }

  return { init, start, stop, resize, TARGET };
})();
