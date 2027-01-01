(function () {
  "use strict";
  const logo = document.querySelector(".brand img");
  if (!logo || !window.HTMLDialogElement) return;
  const logoLink = logo.closest("a");
  let openGame;
  let taps = 0,
    tapTimer;
  function cancelTap() {
    clearTimeout(tapTimer);
    taps = 0;
  }
  function launch() {
    cancelTap();
    openGame ??= createGame();
    openGame();
  }
  logo.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearTimeout(tapTimer);
    if (++taps === 5) {
      launch();
      return;
    }
    tapTimer = setTimeout(() => {
      taps = 0;
      location.assign(logoLink.href);
    }, 550);
  });
  logoLink.setAttribute("aria-keyshortcuts", "Shift+Enter");
  logoLink.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.shiftKey && !event.repeat) {
      event.preventDefault();
      launch();
    }
  });
  window.addEventListener("pagehide", cancelTap);
  document.addEventListener("click", (event) => {
    if (taps && event.target !== logo) cancelTap();
  });

  // Delay the canvas, dialog and game listeners until the Easter egg is opened.
  function createGame() {
    const strings = {
      ru: {
        game: "Змейка",
        secret: "Секретная мини-игра",
        close: "Закрыть игру",
        score: "Счёт",
        best: "Рекорд",
        board: "Игровое поле",
        controls: "Управление",
        up: "Вверх",
        down: "Вниз",
        left: "Влево",
        right: "Вправо",
        help: "Стрелки, WASD или свайп · Пробел — пауза · Esc — выход",
        ready: ["Готов?", "Собирай золотые точки. Избегай стен и собственного хвоста.", "Начать"],
        paused: ["Пауза", "Игра приостановлена.", "Продолжить"],
        over: ["Игра окончена", "Твой счёт", "Играть ещё"],
      },
      en: {
        game: "Snake",
        secret: "Secret mini-game",
        close: "Close game",
        score: "Score",
        best: "Best",
        board: "Game board",
        controls: "Controls",
        up: "Up",
        down: "Down",
        left: "Left",
        right: "Right",
        help: "Arrow keys, WASD or swipe · Space to pause · Esc to exit",
        ready: ["Ready?", "Collect the gold dots. Avoid the walls and your own tail.", "Start"],
        paused: ["Pause", "Game paused.", "Resume"],
        over: ["Game over", "Your score", "Play again"],
      },
      uk: {
        game: "Змійка",
        secret: "Секретна мінігра",
        close: "Закрити гру",
        score: "Рахунок",
        best: "Рекорд",
        board: "Ігрове поле",
        controls: "Керування",
        up: "Вгору",
        down: "Вниз",
        left: "Ліворуч",
        right: "Праворуч",
        help: "Стрілки, WASD або свайп · Пробіл — пауза · Esc — вихід",
        ready: ["Готові?", "Збирай золоті крапки. Уникай стін і власного хвоста.", "Почати"],
        paused: ["Пауза", "Гру призупинено.", "Продовжити"],
        over: ["Гру завершено", "Твій рахунок", "Грати ще"],
      },
    };
    let labels;

    const dialog = document.createElement("dialog");
    dialog.className = "snake-dialog";
    dialog.setAttribute("aria-labelledby", "snake-name");
    dialog.innerHTML = `
  <div class="snake-shell">
    <div class="snake-heading">
      <div class="snake-brand">
        <img src="logo-96.png" alt="">
        <div><small></small><h2 id="snake-name"></h2></div>
      </div>
      <button class="snake-close" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="snake-stats">
      <div class="snake-stat"><span></span><strong class="snake-score">0</strong></div>
      <div class="snake-stat"><span></span><strong class="snake-best">0</strong></div>
    </div>
    <div class="snake-stage">
      <canvas class="snake-canvas" width="400" height="400" tabindex="0" aria-describedby="snake-help"></canvas>
      <div class="snake-overlay">
        <strong class="snake-overlay-title" role="status"></strong>
        <p class="snake-overlay-copy"></p>
        <button class="snake-start" type="button"></button>
      </div>
    </div>
    <div class="snake-controls" role="group">
      <button class="snake-control" type="button" data-direction="up">▲</button>
      <div class="snake-controls-row">
        <button class="snake-control" type="button" data-direction="left">◀</button>
        <button class="snake-control" type="button" data-pause>Ⅱ</button>
        <button class="snake-control" type="button" data-direction="right">▶</button>
      </div>
      <button class="snake-control" type="button" data-direction="down">▼</button>
    </div>
    <p id="snake-help" class="snake-help"></p>
  </div>`;
    document.body.append(dialog);

    const canvas = dialog.querySelector(".snake-canvas");
    const ctx = canvas.getContext("2d");
    const scoreNode = dialog.querySelector(".snake-score");
    const bestNode = dialog.querySelector(".snake-best");
    const overlay = dialog.querySelector(".snake-overlay");
    const overlayTitle = dialog.querySelector(".snake-overlay-title");
    const overlayCopy = dialog.querySelector(".snake-overlay-copy");
    const startButton = dialog.querySelector(".snake-start");
    const closeButton = dialog.querySelector(".snake-close");
    const pauseButton = dialog.querySelector("[data-pause]");
    const cell = 20;
    const cells = canvas.width / cell;
    const directions = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 },
    };
    const queue = [];
    let snake = [],
      food,
      direction;
    let score = 0,
      best = 0,
      state = "ready",
      timer = null;
    function readRecord() {
      try {
        const saved = Number(localStorage.getItem("denofy-snake-record"));
        if (Number.isSafeInteger(saved) && saved <= cells * cells - 3) best = Math.max(best, saved);
      } catch {
        /* Keep the in-memory best when storage is disabled. */
      }
      bestNode.textContent = String(best);
    }
    function localize() {
      labels = strings[document.documentElement.lang] || strings.ru;
      dialog.querySelector(".snake-brand small").textContent = labels.secret;
      dialog.querySelector("h2").textContent = labels.game;
      dialog.querySelector(".snake-help").textContent = labels.help;
      const stats = dialog.querySelectorAll(".snake-stat span");
      stats[0].textContent = labels.score;
      stats[1].textContent = labels.best;
      canvas.setAttribute("aria-label", labels.board);
      closeButton.setAttribute("aria-label", labels.close);
      dialog.querySelector(".snake-controls").setAttribute("aria-label", labels.controls);
      for (const button of dialog.querySelectorAll("[data-direction]")) {
        button.setAttribute("aria-label", labels[button.dataset.direction]);
      }
    }
    function refreshPause() {
      const paused = state === "paused";
      pauseButton.disabled = !paused && state !== "playing";
      pauseButton.textContent = paused ? "▶" : "Ⅱ";
      pauseButton.setAttribute("aria-label", labels.paused[paused ? 2 : 0]);
    }
    function showOverlay() {
      const [title, copy, button] = labels[state];
      overlayTitle.textContent = title;
      overlayCopy.textContent = state === "over" ? copy + " · " + score : copy;
      startButton.textContent = button;
      overlay.classList.remove("is-hidden");
      refreshPause();
      if (dialog.open) startButton.focus({ preventScroll: true });
    }
    function setScore() {
      scoreNode.textContent = String(score);
      if (score > best) {
        best = score;
        bestNode.textContent = String(best);
        try {
          localStorage.setItem("denofy-snake-record", String(best));
        } catch {
          /* Memory only. */
        }
      }
    }
    function randomFood() {
      const used = new Set(snake.map((part) => part.y * cells + part.x));
      let index = Math.floor(Math.random() * (cells * cells - used.size));
      for (let position = 0; position < cells * cells; position++) {
        if (!used.has(position) && index-- === 0)
          return { x: position % cells, y: Math.floor(position / cells) };
      }
      return null;
    }
    function draw() {
      ctx.fillStyle = "#0b100e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(170,205,180,.055)";
      ctx.lineWidth = 1;
      for (let n = 1; n < cells; n++) {
        ctx.beginPath();
        ctx.moveTo(n * cell + 0.5, 0);
        ctx.lineTo(n * cell + 0.5, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, n * cell + 0.5);
        ctx.lineTo(canvas.width, n * cell + 0.5);
        ctx.stroke();
      }
      if (food) {
        ctx.fillStyle = "#e8c47a";
        ctx.fillRect(food.x * cell + 5, food.y * cell + 5, 10, 10);
        ctx.fillStyle = "rgba(232,196,122,.18)";
        ctx.fillRect(food.x * cell + 2, food.y * cell + 2, 16, 16);
        ctx.fillStyle = "#e8c47a";
        ctx.fillRect(food.x * cell + 6, food.y * cell + 6, 8, 8);
      }
      snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#9aebb2" : index % 2 === 0 ? "#56cd80" : "#3daf6a";
        ctx.fillRect(part.x * cell + 2, part.y * cell + 2, cell - 4, cell - 4);
      });
    }
    function resetBoard() {
      snake = [
        { x: 9, y: 10 },
        { x: 8, y: 10 },
        { x: 7, y: 10 },
      ];
      direction = directions.right;
      queue.length = 0;
      score = 0;
      setScore();
      food = randomFood();
      draw();
    }
    function stopTimer() {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    }
    function finishGame() {
      stopTimer();
      state = "over";
      showOverlay();
    }
    function tick() {
      direction = queue.shift() || direction;
      const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
      const eating = head.x === food.x && head.y === food.y;
      const body = eating ? snake : snake.slice(0, -1);
      if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= cells ||
        head.y >= cells ||
        body.some((part) => part.x === head.x && part.y === head.y)
      ) {
        finishGame();
        return;
      }
      snake.unshift(head);
      if (eating) {
        score++;
        setScore();
        food = randomFood();
        if (!food) {
          draw();
          finishGame();
          return;
        }
      } else snake.pop();
      draw();
    }
    function play() {
      if (state === "playing") return;
      if (state === "over") resetBoard();
      state = "playing";
      overlay.classList.add("is-hidden");
      refreshPause();
      canvas.focus({ preventScroll: true });
      timer = setInterval(tick, 130);
    }
    function pause() {
      if (state !== "playing") return;
      stopTimer();
      state = "paused";
      showOverlay();
    }
    function togglePause() {
      if (state === "paused") play();
      else pause();
    }
    function setDirection(name) {
      const candidate = directions[name];
      if (state !== "playing" || !candidate || queue.length >= 2) return;
      // Validate quick turns against the last queued turn, never reverse into the neck.
      const previous = queue.at(-1) || direction;
      if (candidate.x === previous.x || candidate.y === previous.y) return;
      queue.push(candidate);
    }
    startButton.addEventListener("click", play);
    closeButton.addEventListener("click", () => dialog.close());
    pauseButton.addEventListener("click", togglePause);
    for (const button of dialog.querySelectorAll("[data-direction]")) {
      button.addEventListener("click", () => setDirection(button.dataset.direction));
    }
    dialog.addEventListener("close", () => {
      if (dialog.open) return;
      stopTimer();
      state = "ready";
      logoLink.focus({ preventScroll: true });
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pause();
    });
    window.addEventListener("pagehide", pause);
    const keys = {
      ArrowUp: "up",
      KeyW: "up",
      ArrowDown: "down",
      KeyS: "down",
      ArrowLeft: "left",
      KeyA: "left",
      ArrowRight: "right",
      KeyD: "right",
    };
    dialog.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const name = keys[event.code];
      if (name) {
        event.preventDefault();
        setDirection(name);
      } else if (event.code === "Space" && event.target !== closeButton) {
        if (event.target === startButton && !event.repeat) return;
        event.preventDefault();
        if (!event.repeat) togglePause();
      }
    });
    let swipe;
    canvas.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || state !== "playing") return;
      swipe = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!swipe || !canvas.hasPointerCapture(event.pointerId)) return;
      const x = event.clientX - swipe.x,
        y = event.clientY - swipe.y;
      if (Math.max(Math.abs(x), Math.abs(y)) < 14) return;
      setDirection(Math.abs(x) > Math.abs(y) ? (x > 0 ? "right" : "left") : y > 0 ? "down" : "up");
      swipe = null;
    });
    canvas.addEventListener("lostpointercapture", () => {
      swipe = null;
    });
    return function open() {
      if (dialog.open) return;
      stopTimer();
      state = "ready";
      localize();
      readRecord();
      resetBoard();
      showOverlay();
      dialog.showModal();
      dialog.scrollTop = 0;
      startButton.focus({ preventScroll: true });
    };
  }
})();
