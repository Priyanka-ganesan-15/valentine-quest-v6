const CONFIG = {
  yourName: "Priyanka",
  hisName: "Prachu",
  quiz: [
    {
      question: "What’s my go-to comfort drink?",
      options: ["shaken espresso", "Iced matcha", "Iced Coffee", "Dr. Pepper"],
      answer: 1
    },
    {
      question: "Which city do I dream about traveling to next?",
      options: ["Croatia", "Paris", "Barcelona", "Dubai"],
      answer: 0
    },
    {
      question: "What’s my favorite sweet treat?",
      options: ["Macarons", "Tiramisu", "Warm brownies", "custard bun"],
      answer: 0
    },
    {
      question: "What is my love language?",
      options: ["Touch", "words of affirmation", "Quality time", "Acts of service"],
      answer: 2
    },
    {
      question: "My ideal date starts with…",
      options: ["Fancy Dinner", "Thrift shopping", "Movie night", "Coffee and a walk"],
      answer: 1
    }
  ],
  wordles: ["HYATT", "PRACH", "LOVER"],
  youtubeVideoId: "iZ9zs1D4KvU",
  moon: { date: "2026-03-05", phase: "Waning Gibbous", illumination: 96.1 },
  reasons: [
    "You make me laugh even on slow days.",
    "Your hugs feel like home.",
    "You listen to every tiny story I tell.",
    "You’re wildly kind and effortlessly cool.",
    "You bring calm to my chaos.",
    "You encourage my dreams.",
    "Your smile melts my entire day.",
    "You love me in the softest ways.",
    "You’re my best friend.",
    "You make ordinary moments sparkle.",
    "Your hands are my favorite place.",
    "You always know how to comfort me.",
    "You make coffee taste better.",
    "You’re brave and gentle.",
    "You’re my favorite forever."
  ],
  loveNote: "My love,\n\nThank you for being the calm in my storms and the sparkle in my ordinary days. I choose you in all the small ways and the big ones too. Happy Valentine’s Day — today, tomorrow, and always.\n\nForever yours,\nPriyanka",
  polaroids: [
    { src: "assets/polaroids/1.jpg", caption: "Family" },
    { src: "assets/polaroids/2.jpg", caption: "in love" },
    { src: "assets/polaroids/3.jpg", caption: "Temple" },
    { src: "assets/polaroids/4.jpg", caption: "Austin" }
  ]
};

const STORAGE = {
  unlockedStep: "vq_unlockedStep",
  quiz: "vq_quiz",
  wordle: "vq_wordle",
  planner: "vq_planner",
  puzzle: "vq_puzzle",
  sidequests: "vq_sidequests",
  reasons: "vq_reasons",
  yes: "vq_yes"
};

const state = {
  unlockedStep: Number(localStorage.getItem(STORAGE.unlockedStep) || 2),
  quiz: JSON.parse(localStorage.getItem(STORAGE.quiz) || "{}"),
  wordle: JSON.parse(localStorage.getItem(STORAGE.wordle) || "{}"),
  planner: JSON.parse(localStorage.getItem(STORAGE.planner) || "{}"),
  puzzle: JSON.parse(localStorage.getItem(STORAGE.puzzle) || "{}"),
  sidequests: JSON.parse(localStorage.getItem(STORAGE.sidequests) || "{}"),
  reasons: JSON.parse(localStorage.getItem(STORAGE.reasons) || "[]"),
  yesClicked: localStorage.getItem(STORAGE.yes) === "true"
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const saveState = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  updateYaySummary();
};

const saveUnlockedStep = () => {
  localStorage.setItem(STORAGE.unlockedStep, String(state.unlockedStep));
  updateLocks();
};

const setUnlockedStep = (step) => {
  state.unlockedStep = Math.max(state.unlockedStep, step);
  saveUnlockedStep();
};

const stageLabels = [
  "Intro",
  "Quest 1",
  "Quest 2",
  "Build your dream date",
  "Quest 3",
  "Side Quests",
  "Romance Lounge",
  "Final Reveal",
  "Celebration!!!"
];

const updateLocks = () => {
  $$(".chapter").forEach((section) => {
    const step = Number(section.dataset.step || 1);
    if (step <= state.unlockedStep) {
      section.classList.remove("locked");
    } else {
      section.classList.add("locked");
    }
  });

  const progressLabel = $("#progress-label");
  const stageIndex = Math.min(state.unlockedStep, stageLabels.length);
  progressLabel.textContent = `Stage ${stageIndex} of ${stageLabels.length} — ${stageLabels[stageIndex - 1]}`;
};

const scrollToSection = (id) => {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }
};

const sparkleAt = (x, y) => {
  if (prefersReducedMotion) return;
  const spark = document.createElement("span");
  spark.className = "sparkle";
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 900);
};

const confettiBurst = (count = 30) => {
  if (prefersReducedMotion) return;
  for (let i = 0; i < count; i += 1) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.background = Math.random() > 0.5 ? "#d7b46a" : "#f2b6c6";
    confetti.style.animationDelay = `${Math.random() * 0.5}s`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 2000);
  }
};

const vibrate = () => {
  if (navigator.vibrate) {
    navigator.vibrate(10);
  }
};

const initIntersectionObserver = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.2 }
  );

  $$(".chapter").forEach((section) => observer.observe(section));
};

const initNames = () => {
  $("#his-name").textContent = CONFIG.hisName;
  $("#yay-name").textContent = CONFIG.hisName;
};

const initBackground = () => {
  const canvas = $("#bg-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;

  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: Math.random() * 1.5 + 0.3,
    alpha: Math.random() * 0.5 + 0.3
  }));

  const constellations = Array.from({ length: 20 }, () => ({
    x1: Math.random(),
    y1: Math.random(),
    x2: Math.random(),
    y2: Math.random(),
    alpha: Math.random() * 0.3 + 0.1
  }));

  let firefliesEnabled = false;
  let fireflies = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  const spawnFireflies = () => {
    fireflies = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      dx: Math.random() * 0.4 - 0.2,
      dy: Math.random() * 0.4 - 0.2,
      alpha: Math.random() * 0.6 + 0.2
    }));
  };

  const draw = () => {
    if (prefersReducedMotion) return;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#0b0a12";
    ctx.fillRect(0, 0, width, height);

    stars.forEach((star) => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
      ctx.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = "rgba(215, 180, 106, 0.2)";
    constellations.forEach((line) => {
      ctx.beginPath();
      ctx.globalAlpha = line.alpha;
      ctx.moveTo(line.x1 * width, line.y1 * height);
      ctx.lineTo(line.x2 * width, line.y2 * height);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    for (let i = 0; i < 15; i += 1) {
      const x = (Math.sin(Date.now() / 2000 + i) * 0.3 + 0.5) * width;
      const y = (Math.cos(Date.now() / 3000 + i) * 0.3 + 0.5) * height;
      ctx.strokeStyle = "rgba(242,182,198,0.15)";
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (firefliesEnabled) {
      fireflies.forEach((fly) => {
        fly.x += fly.dx;
        fly.y += fly.dy;
        if (fly.x < 0 || fly.x > width) fly.dx *= -1;
        if (fly.y < 0 || fly.y > height) fly.dy *= -1;
        ctx.beginPath();
        ctx.fillStyle = `rgba(215,180,106,${fly.alpha})`;
        ctx.arc(fly.x, fly.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();

  const firefliesToggle = $("#fireflies-toggle");
  firefliesToggle.addEventListener("change", (event) => {
    firefliesEnabled = event.target.checked;
    if (firefliesEnabled) spawnFireflies();
  });
};

const initGlobalInteractions = () => {
  $("#start-quest").addEventListener("click", () => scrollToSection("quest1"));

  document.addEventListener("click", (event) => {
    if (event.target.closest("button") || event.target.closest(".option-card")) {
      vibrate();
      sparkleAt(event.clientX, event.clientY);
    }
  });

  $("#reset-all").addEventListener("click", () => {
    localStorage.removeItem(STORAGE.unlockedStep);
    localStorage.removeItem(STORAGE.quiz);
    localStorage.removeItem(STORAGE.wordle);
    localStorage.removeItem(STORAGE.planner);
    localStorage.removeItem(STORAGE.puzzle);
    localStorage.removeItem(STORAGE.sidequests);
    localStorage.removeItem(STORAGE.reasons);
    localStorage.removeItem(STORAGE.yes);
    window.location.reload();
  });
};

const initQuiz = () => {
  const quizContainer = $("#quiz-container");
  const quizActions = $("#quiz-actions");
  const quizResult = $("#quiz-result");
  let activeQuestions = [...CONFIG.quiz];
  let selections = new Map();
  let missedIndices = [];
  let missedQuestions = [];

  const renderQuiz = () => {
    quizContainer.innerHTML = "";
    selections.clear();
    activeQuestions.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "quiz-card";
      card.innerHTML = `<strong>${item.question}</strong>`;
      const optionsWrap = document.createElement("div");
      optionsWrap.className = "quiz-options";
      item.options.forEach((option, optIndex) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option";
        btn.textContent = option;
        btn.addEventListener("click", () => {
          selections.set(index, optIndex);
          $$(".quiz-option", optionsWrap).forEach((el) => el.classList.remove("selected"));
          btn.classList.add("selected");
        });
        optionsWrap.appendChild(btn);
      });
      card.appendChild(optionsWrap);
      quizContainer.appendChild(card);
    });

    quizActions.innerHTML = "";
    const submit = document.createElement("button");
    submit.className = "btn btn-primary";
    submit.textContent = "Submit";
    submit.addEventListener("click", submitQuiz);
    quizActions.appendChild(submit);
  };

  const submitQuiz = () => {
    let score = 0;
    missedIndices = [];
    activeQuestions.forEach((item, index) => {
      const selected = selections.get(index);
      if (selected === item.answer) {
        score += 1;
      } else {
        missedIndices.push(index);
      }
    });

    if (score >= 4) {
      quizResult.textContent = `You scored ${score}/${activeQuestions.length}. Passed!`;
      state.quiz = { completed: true, passed: true };
      saveState(STORAGE.quiz, state.quiz);
      setUnlockedStep(3);
      quizActions.innerHTML = "";
    } else {
      missedQuestions = missedIndices.map((i) => activeQuestions[i]);
      quizResult.textContent = `You scored ${score}/${activeQuestions.length}. Try again, my love.`;
      const retryAll = document.createElement("button");
      retryAll.className = "btn btn-ghost";
      retryAll.textContent = "Retry all";
      retryAll.addEventListener("click", () => {
        activeQuestions = [...CONFIG.quiz];
        renderQuiz();
        quizResult.textContent = "";
      });

      const retryMissed = document.createElement("button");
      retryMissed.className = "btn btn-ghost";
      retryMissed.textContent = "Retry only missed";
      retryMissed.addEventListener("click", () => {
        activeQuestions = missedQuestions.length ? missedQuestions : [...CONFIG.quiz];
        renderQuiz();
        quizResult.textContent = "";
      });

      quizActions.innerHTML = "";
      quizActions.append(retryAll, retryMissed);
    }
  };

  if (state.quiz?.passed) {
    quizResult.textContent = "Quest complete. You already passed!";
    setUnlockedStep(3);
    quizActions.innerHTML = "";
  } else {
    renderQuiz();
  }
};

const initWordle = () => {
  const boardsContainer = $("#wordle-boards");
  const keyboardContainer = $("#wordle-keyboard");
  const status = $("#wordle-status");
  const progress = $("#wordle-progress");

  const stored = state.wordle || {};
  const words = CONFIG.wordles;
  const wordleStates = words.map((word) => ({
    word,
    grid: Array.from({ length: 6 }, () => Array(5).fill("")),
    tileStates: Array.from({ length: 6 }, () => Array(5).fill("")),
    row: 0,
    col: 0,
    completed: Boolean(stored[word]?.completed),
    solved: Boolean(stored[word]?.solved),
    keyStates: {}
  }));

  let activeIndex = 0;

  const updateProgress = () => {
    const solvedCount = wordleStates.filter((w) => w.solved).length;
    progress.textContent = `Solved ${solvedCount} / ${words.length}`;
    if (solvedCount >= 2) {
      setUnlockedStep(4);
      status.textContent = "Quest complete — you unlocked the next chapter.";
    }
  };

  const renderBoards = () => {
    boardsContainer.innerHTML = "";
    wordleStates.forEach((stateItem, index) => {
      const board = document.createElement("div");
      board.className = "wordle-board";
      board.dataset.index = index;
      board.addEventListener("click", () => setActiveBoard(index));

      stateItem.grid.forEach((row) => {
        const rowEl = document.createElement("div");
        rowEl.className = "wordle-row";
        row.forEach((letter) => {
          const tile = document.createElement("div");
          tile.className = "wordle-tile";
          tile.textContent = letter;
          rowEl.appendChild(tile);
        });
        board.appendChild(rowEl);
      });

      boardsContainer.appendChild(board);
    });
    setActiveBoard(activeIndex);
  };

  const updateBoardUI = (index) => {
    const board = boardsContainer.children[index];
    if (!board) return;
    const stateItem = wordleStates[index];
    const tiles = board.querySelectorAll(".wordle-tile");
    tiles.forEach((tile, i) => {
      const r = Math.floor(i / 5);
      const c = i % 5;
      tile.textContent = stateItem.grid[r][c];
      tile.dataset.state = stateItem.tileStates[r][c] || "";
    });
  };

  const applyStatesToRow = (index, row, states) => {
    const board = boardsContainer.children[index];
    if (!board) return;
    const tiles = board.querySelectorAll(".wordle-tile");
    states.forEach((stateValue, idx) => {
      const tileIndex = row * 5 + idx;
      tiles[tileIndex].dataset.state = stateValue;
      wordleStates[index].tileStates[row][idx] = stateValue;
    });
  };

  const setActiveBoard = (index) => {
    activeIndex = index;
    $$(".wordle-board").forEach((board, idx) => {
      board.classList.toggle("active", idx === index);
    });
    updateKeyboard();
  };

  const createKeyboard = () => {
    const keys = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
    keyboardContainer.innerHTML = "";
    keys.forEach((row) => {
      row.split("").forEach((key) => {
        const keyBtn = document.createElement("button");
        keyBtn.className = "key";
        keyBtn.textContent = key;
        keyBtn.dataset.key = key;
        keyBtn.addEventListener("click", () => handleKey(key));
        keyboardContainer.appendChild(keyBtn);
      });
    });
    const enter = document.createElement("button");
    enter.className = "key";
    enter.textContent = "Enter";
    enter.dataset.key = "ENTER";
    enter.addEventListener("click", () => handleKey("ENTER"));
    keyboardContainer.appendChild(enter);

    const back = document.createElement("button");
    back.className = "key";
    back.textContent = "⌫";
    back.dataset.key = "BACKSPACE";
    back.addEventListener("click", () => handleKey("BACKSPACE"));
    keyboardContainer.appendChild(back);
  };

  const updateKeyboard = () => {
    const stateItem = wordleStates[activeIndex];
    const keyButtons = keyboardContainer.querySelectorAll(".key");
    keyButtons.forEach((btn) => {
      const key = btn.dataset.key;
      if (!key || key.length > 1) return;
      btn.dataset.state = stateItem.keyStates[key] || "";
    });
  };

  const commitGuess = () => {
    const stateItem = wordleStates[activeIndex];
    if (stateItem.col < 5) return;

    const guess = stateItem.grid[stateItem.row].join("");
    const answer = stateItem.word;
    const answerArray = answer.split("");
    const result = Array(5).fill("absent");

    guess.split("").forEach((letter, idx) => {
      if (letter === answer[idx]) {
        result[idx] = "correct";
        answerArray[idx] = null;
      }
    });

    guess.split("").forEach((letter, idx) => {
      if (result[idx] === "correct") return;
      const found = answerArray.indexOf(letter);
      if (found !== -1) {
        result[idx] = "present";
        answerArray[found] = null;
      }
    });

    applyStatesToRow(activeIndex, stateItem.row, result);
    result.forEach((stateValue, idx) => {
      const letter = guess[idx];
      const current = stateItem.keyStates[letter];
      if (current === "correct") return;
      if (current === "present" && stateValue === "absent") return;
      stateItem.keyStates[letter] = stateValue;
    });

    updateKeyboard();

    if (guess === answer) {
      stateItem.completed = true;
      stateItem.solved = true;
      status.textContent = `Solved ${answer}!`; 
      persistWordleState();
      updateProgress();
      return;
    }

    if (stateItem.row >= 5) {
      stateItem.completed = true;
      stateItem.solved = false;
      status.textContent = `Out of attempts for ${answer}.`; 
      persistWordleState();
      updateProgress();
      return;
    }

    stateItem.row += 1;
    stateItem.col = 0;
  };

  const handleKey = (key) => {
    const stateItem = wordleStates[activeIndex];
    if (stateItem.completed) return;

    if (key === "BACKSPACE") {
      if (stateItem.col > 0) {
        stateItem.col -= 1;
        stateItem.grid[stateItem.row][stateItem.col] = "";
        updateBoardUI(activeIndex);
      }
      return;
    }

    if (key === "ENTER") {
      commitGuess();
      return;
    }

    if (/^[A-Z]$/.test(key)) {
      if (stateItem.col < 5) {
        stateItem.grid[stateItem.row][stateItem.col] = key;
        stateItem.col += 1;
        updateBoardUI(activeIndex);
      }
    }
  };

  const persistWordleState = () => {
    const data = {};
    wordleStates.forEach((item) => {
      data[item.word] = { completed: item.completed, solved: item.solved };
    });
    state.wordle = data;
    saveState(STORAGE.wordle, data);
  };

  const resetWordle = (index) => {
    const stateItem = wordleStates[index];
    stateItem.grid = Array.from({ length: 6 }, () => Array(5).fill(""));
    stateItem.tileStates = Array.from({ length: 6 }, () => Array(5).fill(""));
    stateItem.row = 0;
    stateItem.col = 0;
    stateItem.completed = false;
    stateItem.solved = false;
    stateItem.keyStates = {};
    persistWordleState();
    renderBoards();
    updateProgress();
    status.textContent = "Wordle reset. Try again.";
  };

  $("#reset-wordle").addEventListener("click", () => resetWordle(activeIndex));
  $("#reset-all-wordles").addEventListener("click", () => {
    wordleStates.forEach((_, idx) => resetWordle(idx));
  });

  window.addEventListener("keydown", (event) => {
    if (document.activeElement.tagName === "INPUT") return;
    if (/^[a-zA-Z]$/.test(event.key)) {
      handleKey(event.key.toUpperCase());
    } else if (event.key === "Backspace") {
      handleKey("BACKSPACE");
    } else if (event.key === "Enter") {
      handleKey("ENTER");
    }
  });

  createKeyboard();
  renderBoards();
  updateProgress();
};

const initPlanner = () => {
  const groups = ["breakfast", "mid", "evening", "night", "bonus"];
  const groupLabels = {
    breakfast: "Breakfast",
    mid: "Mid-afternoon",
    evening: "Evening",
    night: "Night",
    bonus: "Top or bottom"
  };
  const selections = state.planner?.selections || {};

  const updateUI = () => {
    $$(".planner-group").forEach((groupEl) => {
      const group = groupEl.dataset.group;
      $$(".option-card", groupEl).forEach((btn) => {
        btn.classList.toggle("selected", selections[group] === btn.dataset.value);
      });
    });

    const timeline = $("#timeline");
    timeline.innerHTML = "";
    groups.forEach((group) => {
      const li = document.createElement("li");
      const label = groupLabels[group] || group;
      li.textContent = selections[group] ? `${label}: ${selections[group]}` : `${label}: ???`;
      timeline.appendChild(li);
    });

    const completion = groups.filter((g) => selections[g]).length;
    const percent = (completion / groups.length) * 100;
    $("#chemistry-fill").style.width = `${percent}%`;
  };

  $$(".planner-group").forEach((groupEl) => {
    const group = groupEl.dataset.group;
    if (!group) return;
    $$(".option-card", groupEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        selections[group] = btn.dataset.value;
        state.planner.selections = selections;
        saveState(STORAGE.planner, state.planner);
        updateUI();
      });
    });
  });

  const lockBtn = $("#lock-date");
  lockBtn.addEventListener("click", () => {
    const complete = groups.every((g) => selections[g]);
    if (!complete) {
      $("#planner-status").textContent = "Pick one option in each category.";
      return;
    }
    state.planner.completed = true;
    saveState(STORAGE.planner, state.planner);
    setUnlockedStep(5);
    $("#planner-status").textContent = "Date locked! Quest 3 unlocked.";
  });

  if (state.planner?.completed) {
    setUnlockedStep(5);
    $("#planner-status").textContent = "Date already locked.";
  }

  updateUI();
};

const initPuzzle = () => {
  const board = $("#puzzle-board");
  const tray = $("#puzzle-tray");
  const status = $("#puzzle-status");
  const pieces = [];
  const slots = [];
  const columns = 5;
  const rows = 6;
  const total = columns * rows;
  let selectedPiece = null;
  let imageUrl = "assets/us.jpg";

  const fallback = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='720'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%23d7b46a' offset='0'/><stop stop-color='%23f2b6c6' offset='1'/></linearGradient></defs><rect width='600' height='720' fill='%230b0a12'/><rect x='40' y='40' width='520' height='640' rx='24' fill='url(%23g)'/><text x='300' y='360' fill='%230b0a12' font-size='40' text-anchor='middle' font-family='sans-serif'>Us</text></svg>";

  const loadImage = () => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(imageUrl);
    img.onerror = () => resolve(fallback);
    img.src = imageUrl;
  });

  const createSlots = () => {
    board.innerHTML = "";
    tray.innerHTML = "";
    slots.length = 0;
    pieces.length = 0;
    for (let i = 0; i < total; i += 1) {
      const slot = document.createElement("div");
      slot.className = "puzzle-slot";
      slot.dataset.index = i;
      slot.addEventListener("click", () => {
        if (!selectedPiece) return;
        const existing = slot.firstChild;
        if (existing) tray.appendChild(existing);
        slot.appendChild(selectedPiece);
        selectedPiece.classList.remove("selected");
        selectedPiece = null;
        checkCompletion();
      });
      slots.push(slot);
      board.appendChild(slot);
    }
  };

  const createPieces = (imgSrc) => {
    for (let i = 0; i < total; i += 1) {
      const piece = document.createElement("div");
      piece.className = "puzzle-piece";
      piece.dataset.index = i;
      const x = (i % columns) * (100 / (columns - 1));
      const y = Math.floor(i / columns) * (100 / (rows - 1));
      piece.style.backgroundImage = `url('${imgSrc}')`;
      piece.style.backgroundPosition = `${x}% ${y}%`;
      piece.addEventListener("click", (event) => {
        event.stopPropagation();
        $$(".puzzle-piece").forEach((p) => p.classList.remove("selected"));
        piece.classList.add("selected");
        selectedPiece = piece;
      });
      pieces.push(piece);
      tray.appendChild(piece);
    }
  };

  const shufflePieces = () => {
    const shuffled = [...pieces].sort(() => Math.random() - 0.5);
    tray.innerHTML = "";
    shuffled.forEach((piece) => tray.appendChild(piece));
    slots.forEach((slot) => (slot.innerHTML = ""));
    selectedPiece = null;
  };

  const solvePuzzle = () => {
    slots.forEach((slot) => (slot.innerHTML = ""));
    pieces.forEach((piece) => {
      const index = Number(piece.dataset.index);
      const slot = slots[index];
      if (slot) slot.appendChild(piece);
    });
    selectedPiece = null;
    checkCompletion();
  };

  const checkCompletion = () => {
    const complete = slots.every((slot, index) => {
      const piece = slot.firstChild;
      return piece && Number(piece.dataset.index) === index;
    });
    if (complete) {
      status.textContent = "Puzzle complete!";
      state.puzzle.completed = true;
      saveState(STORAGE.puzzle, state.puzzle);
      setUnlockedStep(6);
      confettiBurst(40);
    }
  };

  $("#shuffle-puzzle").addEventListener("click", shufflePieces);
  $("#reset-puzzle").addEventListener("click", () => {
    shufflePieces();
    status.textContent = "Puzzle reset. Try again.";
  });
  $("#solve-puzzle").addEventListener("click", () => {
    solvePuzzle();
    state.puzzle.completed = true;
    saveState(STORAGE.puzzle, state.puzzle);
    setUnlockedStep(8);
    status.textContent = "Puzzle auto-solved.";
  });

  loadImage().then((src) => {
    createSlots();
    createPieces(src);
    shufflePieces();
    if (state.puzzle?.completed) {
      status.textContent = "Puzzle already completed.";
      setUnlockedStep(6);
    }
  });
};

const initSideQuests = () => {
  const progress = $("#sidequest-progress");
  const kissArea = $("#kiss-area");
  const kissStatus = $("#kiss-status");
  const roseArea = $("#rose-area");
  const roseStatus = $("#rose-status");
  const beatArea = $("#beat-area");
  const beatHeart = $("#beat-heart");
  const beatStatus = $("#beat-status");

  let kissInterval = null;
  let kissTimer = null;
  let roseInterval = null;
  let beatInterval = null;
  let beatTimeout = null;
  let beatTapHandler = null;

  const updateProgress = () => {
    const completedCount = ["kiss", "rose", "beat"].filter((key) => state.sidequests?.[key]).length;
    progress.textContent = `Progress ${completedCount} / 3`;
    if (completedCount === 3) {
      setUnlockedStep(7);
    }
  };

  const stopKiss = () => {
    clearInterval(kissInterval);
    clearInterval(kissTimer);
    kissInterval = null;
    kissTimer = null;
  };

  $("#kiss-start").addEventListener("click", () => {
    stopKiss();
    kissArea.innerHTML = "";
    kissStatus.textContent = "";
    let time = 15;
    let score = 0;

    kissInterval = setInterval(() => {
      const item = document.createElement("div");
      item.className = "spawn-item";
      item.textContent = Math.random() > 0.5 ? "💋" : "💖";
      item.style.left = `${Math.random() * 80 + 10}%`;
      item.style.top = `${Math.random() * 70 + 10}%`;
      item.addEventListener("click", () => {
        score += 1;
        item.remove();
      });
      kissArea.appendChild(item);
      setTimeout(() => item.remove(), 1800);
    }, 700);

    kissTimer = setInterval(() => {
      time -= 1;
      if (time <= 0) {
        stopKiss();
        state.sidequests.kiss = true;
        saveState(STORAGE.sidequests, state.sidequests);
        kissStatus.textContent = `Score ${score}. Stolen kisses complete!`;
        updateProgress();
      }
    }, 1000);
  });

  const stopRose = () => {
    clearInterval(roseInterval);
    roseInterval = null;
  };

  $("#rose-start").addEventListener("click", () => {
    stopRose();
    roseArea.innerHTML = "";
    roseStatus.textContent = "";
    let count = 0;

    roseInterval = setInterval(() => {
      const rose = document.createElement("div");
      rose.className = "rose";
      rose.textContent = "🌹";
      rose.style.left = `${Math.random() * 80 + 10}%`;
      rose.addEventListener("click", () => {
        count += 1;
        rose.remove();
        if (count >= 10) {
          stopRose();
          state.sidequests.rose = true;
          saveState(STORAGE.sidequests, state.sidequests);
          roseStatus.textContent = "Collected 10 roses!";
          updateProgress();
        }
      });
      rose.addEventListener("animationend", () => rose.remove());
      roseArea.appendChild(rose);
    }, 600);
  });

  const stopBeat = () => {
    clearInterval(beatInterval);
    clearTimeout(beatTimeout);
    beatInterval = null;
    beatTimeout = null;
    if (beatTapHandler) {
      beatArea.removeEventListener("click", beatTapHandler);
      beatTapHandler = null;
    }
  };

  $("#beat-start").addEventListener("click", () => {
    stopBeat();
    beatStatus.textContent = "";
    let taps = 0;
    let score = 0;
    const beatIntervalMs = 700;
    const startTime = performance.now();

    beatInterval = setInterval(() => {
      beatHeart.style.transform = "scale(1.2)";
      setTimeout(() => (beatHeart.style.transform = "scale(1)"), 150);
    }, beatIntervalMs);

    beatTapHandler = () => {
      const now = performance.now();
      const diff = (now - startTime) % beatIntervalMs;
      const offset = Math.min(diff, beatIntervalMs - diff);
      const tapScore = Math.max(0, 100 - (offset / beatIntervalMs) * 100);
      score += tapScore;
      taps += 1;
      beatHeart.style.boxShadow = tapScore > 60 ? "0 0 20px rgba(158,230,193,0.7)" : "0 0 20px rgba(255,139,167,0.7)";
    };

    beatArea.addEventListener("click", beatTapHandler);

    beatTimeout = setTimeout(() => {
      stopBeat();
      state.sidequests.beat = true;
      saveState(STORAGE.sidequests, state.sidequests);
      const avg = taps ? Math.round(score / taps) : 0;
      beatStatus.textContent = `Synced score ${avg}. Heartbeat complete.`;
      updateProgress();
    }, 12000);
  });

  if (!state.sidequests) state.sidequests = {};
  updateProgress();
};

const initLounge = () => {
  const reasonsWall = $("#reasons-wall");
  const reasonInput = $("#reason-input");
  const addReason = $("#add-reason");

  const renderReasons = (list) => {
    reasonsWall.innerHTML = "";
    list.forEach((reason) => {
      const chip = document.createElement("button");
      chip.className = "reason-chip";
      chip.textContent = reason;
      chip.addEventListener("click", () => chip.classList.add("revealed"));
      reasonsWall.appendChild(chip);
    });
  };

  const reasonsList = [...CONFIG.reasons, ...state.reasons];
  renderReasons(reasonsList);

  addReason.addEventListener("click", () => {
    if (!reasonInput.value.trim()) return;
    state.reasons.push(reasonInput.value.trim());
    saveState(STORAGE.reasons, state.reasons);
    renderReasons([...CONFIG.reasons, ...state.reasons]);
    reasonInput.value = "";
  });

  $("#shuffle-reasons").addEventListener("click", () => {
    const combined = [...CONFIG.reasons, ...state.reasons].sort(() => Math.random() - 0.5);
    renderReasons(combined);
  });

  $("#reveal-reasons").addEventListener("click", () => {
    $$(".reason-chip").forEach((chip) => chip.classList.add("revealed"));
  });

  const polaroidWall = $("#polaroid-wall");
  polaroidWall.innerHTML = "";
  CONFIG.polaroids.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "polaroid";
    card.style.setProperty("--tilt", index % 2 ? 1 : -1);
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption;
    img.addEventListener("error", () => {
      img.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%23d7b46a' offset='0'/><stop stop-color='%23f2b6c6' offset='1'/></linearGradient></defs><rect width='300' height='300' fill='url(%23g)'/></svg>";
    });
    const caption = document.createElement("div");
    caption.textContent = item.caption;
    card.append(img, caption);
    card.addEventListener("click", (event) => sparkleAt(event.clientX, event.clientY));
    polaroidWall.appendChild(card);
  });

  const modal = $("#note-modal");
  const noteText = $("#note-text");
  let typingTimer = null;

  const openModal = () => {
    modal.hidden = false;
    noteText.textContent = "";
    let index = 0;
    if (prefersReducedMotion) {
      noteText.textContent = CONFIG.loveNote;
      return;
    }
    clearInterval(typingTimer);
    typingTimer = setInterval(() => {
      noteText.textContent += CONFIG.loveNote[index];
      index += 1;
      if (index >= CONFIG.loveNote.length) {
        clearInterval(typingTimer);
      }
    }, 30);
  };

  const closeModal = () => {
    modal.hidden = true;
    clearInterval(typingTimer);
  };

  $("#open-note").addEventListener("click", openModal);
  $("#close-note").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target.dataset.close) closeModal();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  $("#moon-phase").textContent = CONFIG.moon.phase;
  $("#moon-illumination").textContent = `Illumination: ${CONFIG.moon.illumination}%`;

  let ytPlayer = null;
  let ytReady = false;
  const ytContainer = $("#yt-container");

  const loadYouTube = () => new Promise((resolve) => {
    if (ytReady) return resolve();
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    window.onYouTubeIframeAPIReady = () => {
      ytReady = true;
      resolve();
    };
    document.body.appendChild(tag);
  });

  const initYouTubePlayer = async () => {
    await loadYouTube();
    if (ytPlayer) return;
    ytPlayer = new YT.Player(ytContainer, {
      height: "0",
      width: "0",
      videoId: CONFIG.youtubeVideoId,
      playerVars: { autoplay: 0, controls: 0, modestbranding: 1, playsinline: 1 }
    });
  };

  initYouTubePlayer();

  $("#music-play").addEventListener("click", () => {
    if (ytPlayer) {
      ytPlayer.playVideo();
    }
    window.open(`https://www.youtube.com/watch?v=${CONFIG.youtubeVideoId}`, "_blank", "noopener");
  });

  $("#music-pause").addEventListener("click", () => {
    if (ytPlayer) ytPlayer.pauseVideo();
  });
};

const initFinalReveal = () => {
  const yesBtn = $("#yes-btn");
  const noBtn = $("#no-btn");
  const status = $("#final-status");

  const dodge = () => {
    const container = $("#final");
    const rect = container.getBoundingClientRect();
    const x = Math.random() * (rect.width - 100);
    const y = Math.random() * (rect.height - 100);
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  };

  noBtn.addEventListener("mouseenter", dodge);
  noBtn.addEventListener("touchstart", dodge, { passive: true });

  yesBtn.addEventListener("click", () => {
    status.textContent = "Yes! See you at the celebration.";
    state.yesClicked = true;
    localStorage.setItem(STORAGE.yes, "true");
    setUnlockedStep(9);
    confettiBurst(60);
    scrollToSection("yay");
  });

  if (state.yesClicked) {
    setUnlockedStep(9);
    status.textContent = "Already answered yes. 💖";
  }
};

const initAccessibility = () => {
  if (prefersReducedMotion) {
    document.body.classList.add("reduce-motion");
  }
};

const updateYaySummary = () => {
  const gameStates = $("#game-states");
  const dateSummary = $("#date-summary");
  if (!gameStates || !dateSummary) return;

  const wordleSolved = Object.values(state.wordle || {}).filter((item) => item?.solved).length;
  const sidequestCount = ["kiss", "rose", "beat"].filter((key) => state.sidequests?.[key]).length;

  const gameLines = [
    `Quiz: ${state.quiz?.passed ? "Passed" : "Not yet"}`,
    `Wordles: ${wordleSolved} / ${CONFIG.wordles.length} solved`,
    `Planner: ${state.planner?.completed ? "Locked in" : "Not yet"}`,
    `Puzzle: ${state.puzzle?.completed ? "Complete" : "Not yet"}`,
    `Side quests: ${sidequestCount} / 3 complete`,
    `Final answer: ${state.yesClicked ? "Yes" : "Pending"}`
  ];

  gameStates.innerHTML = "";
  gameLines.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    gameStates.appendChild(li);
  });

  const selections = state.planner?.selections || {};
  const labelMap = {
    breakfast: "Breakfast",
    mid: "Mid-afternoon",
    evening: "Evening",
    night: "Night",
    bonus: "Top or bottom"
  };
  const order = ["breakfast", "mid", "evening", "night", "bonus"];

  dateSummary.innerHTML = "";
  order.forEach((key) => {
    const li = document.createElement("li");
    const label = labelMap[key] || key;
    li.textContent = `${label}: ${selections[key] || "???"}`;
    dateSummary.appendChild(li);
  });
};

const initWordleKeys = () => {
  $("#wordle-status").textContent = "Pick a board and start guessing.";
};

const initApp = () => {
  initAccessibility();
  initNames();
  updateLocks();
  initIntersectionObserver();
  initBackground();
  initGlobalInteractions();
  initQuiz();
  initWordle();
  initWordleKeys();
  initPlanner();
  initPuzzle();
  initSideQuests();
  initLounge();
  initFinalReveal();
  updateYaySummary();
};

initApp();
