/**
 * ═══ НАСТРОЙКИ ═══
 * Фото: assets/hero.jpg, assets/step-1.jpg … step-7.jpg
 */
const XP_PER_ACHIEVEMENT = 100;

/**
 * Длинное поздравление после покупки подарка (можно много абзацев).
 * Переносы строк сохраняются — пиши между обратными кавычками `...`.
 */
const CONGRATS_MESSAGE = `С Днём Рождения, Назарчик!
Хочу пожелать тебе всего самого наилучшего! Что бы у тебя всегда была улыбка на лице!
Что бы ты всегда верил в себя и в свои силы! Пускай все к чему ты идешь всегда идет к тебе на встречу, а все что ты себе там понапридумывал: все твои цели и мечты - сбываются!  Я очень рад что познакомился с тобой и даже удивлен что дружба может вот так рождаться из воздуха.. Но все что не происходит - все к лучшему!

С днем рождения тебя еще раз пупсик) очень жаль что я не смог к тебеприехать.

С любовью,
Mak1ch`;

/** Бонус в магазине: змейка → 66 XP */
const BONUS_XP_TOTAL = 66;
const SNAKE_TARGET_SCORE = 20;
const STORAGE_KEY = "nazalada-v3";

const ACHIEVEMENTS = [
  {
    id: "cs2",
    icon: "🎮",
    title: "Ебать мы их вытерли в мусор просто",
    type: "quest",
    questObjective: "Познакомиться в Counter-Strike 2",
    questReward: "Первая встреча — 15 ноября 2024, начало дружбы",
    ps: "И да я реально сидел полчаса искал нашу первую катку",
    toastDesc: "Познакомились в CS2",
    image: "assets/step-1.jpg",
    x: 50,
    y: 88,
    connectsTo: [],
  },
  {
    id: "friendship",
    icon: "🤝",
    title: "Дружба",
    type: "quest",
    questObjective: "Дружите с Mak1ch'ем 2 месяца",
    questReward:
      "Увидеть лоб Mak1ch'a",
    toastDesc: "Дружба — 2 месяца",
    image: "assets/step-2.png",
    frame: "meme-circle",
    x: 50,
    y: 72,
    connectsTo: ["cs2"],
  },
  {
    id: "step-3",
    icon: "🗡️",
    secret: true,
    title: "Грязный Шалунишка ",
    type: "quest",
    questObjective: "Втереться в доверие к Mak1ch'у",
    questReward: "Получить подгон от Mak1ch'a - Shadow Daggers | Freehand ",
    toastDesc: "Получил подгон от Mak1ch'a",
    image: "assets/step-3.jpg",
    video: "assets/step-3.mp4",
    x: 78,
    y: 58,
    connectsTo: ["friendship"],
  },
  {
    id: "step-4",
    icon: "🔥",
    title: "Проституточная хуйня",
    type: "quest",
    questObjective: " Просто дружите с Mak1ch'ем ",
    questReward: "Радость Mak1ch'a от дружбы с вами",
    toastDesc: "Проституточная хуйня",
    image: "assets/step-4.jpg",
    frame: "yacht-party",
    x: 50,
    y: 58,
    connectsTo: ["friendship"],
  },
  {
    id: "step-5",
    icon: "🎰",
    title: "Неожиданная встреча",
    type: "quest",
    questObjective: "Встретиться с Mak1ch'ем на фестивале во Вроцлаве",
    questReward: "Возможность наконец-то покурить сигарету с Mak1ch'ем",
    toastDesc: "Неожиданная встреча · Wrocław",
    image: "assets/step-5.png",
    frame: "vegas-purple",
    x: 38,
    y: 48,
    connectsTo: ["step-4"],
  },
  {
    id: "step-7",
    icon: "🎂",
    isFinal: true,
    title: "С Днём Рождения, Nazalada!",
    type: "quest",
    questObjective: "Быть самым разьебным в этом году",
    questReward: "Тун Тун Тун ТУН ТУН ",
    toastDesc: "С Днём Рождения!",
    image: "assets/step-7.jpg",
    frame: "birthday",
    x: 50,
    y: 26,
    connectsTo: ["step-5"],
  },
  {
    id: "mystery-2",
    icon: "❓",
    secret: true,
    deferred: true,
    title: "Важно! Важно! Важно!",
    type: "quest",
    questObjective: "Поздравить Mak1ch'а с днем рождения",
    questReward: "Пока неизвестно",
    toastDesc: "10 октября · не забыть",
    frame: "rofl-calendar",
    x: 78,
    y: 26,
    connectsTo: ["step-7"],
  },
];

const LOCKED_NODES = [];

const SHOP_ITEMS = [
  {
    id: "congrats",
    icon: "🎁",
    name: "Главный подарок",
    desc: "Настоящее поздравление",
    cost: 666,
  },
];

/** Узел на карте — только после получения награды за нужный квест */
function isAchievementVisible(ach) {
  const id = ach.id;
  if (id === "cs2" || id === "friendship") return true;
  if (id === "step-3" || id === "step-4") return state.claimed.has("friendship");
  if (id === "step-5") return state.claimed.has("step-4");
  if (id === "step-7") return state.claimed.has("step-5");
  if (id === "mystery-2") return state.claimed.has("step-7");
  return true;
}

function getVisibleAchievements() {
  return ACHIEVEMENTS.filter(isAchievementVisible);
}

/** step-4 можно открыть до секретного step-3 */
function canOpenAchievement(id) {
  if (state.claimed.has(id)) return true;
  switch (id) {
    case "cs2":
      return true;
    case "friendship":
      return state.claimed.has("cs2");
    case "step-3":
    case "step-4":
      return state.claimed.has("friendship");
    case "step-5":
      return state.claimed.has("step-4");
    case "step-7":
      return state.claimed.has("step-5");
    case "mystery-2":
      return state.claimed.has("step-7");
    default:
      return false;
  }
}

function collectLineKeys() {
  const keys = new Set();
  getAllTreeNodes().forEach((node) => {
    (node.connectsTo || []).forEach((parentId) => {
      const parent = NODE_MAP[parentId];
      if (!parent || !isAchievementVisible(node) || !isAchievementVisible(parent)) {
        return;
      }
      keys.add(`${parentId}->${node.id}`);
    });
  });
  return keys;
}

function getVisibleLockedNodes() {
  return LOCKED_NODES;
}

function getAllTreeNodes() {
  return [...getVisibleAchievements(), ...getVisibleLockedNodes()];
}

const NODE_MAP = Object.fromEntries(
  [...ACHIEVEMENTS, ...LOCKED_NODES].map((n) => [n.id, n])
);

function achievementsForShop() {
  return ACHIEVEMENTS.filter((a) => !a.deferred);
}

const $ = (sel) => document.querySelector(sel);

const state = {
  xp: 0,
  claimed: new Set(),
  opened: new Set(),
  purchased: new Set(),
  finalOpened: false,
  divanEarned: false,
};

const els = {
  hud: $("#hud"),
  xpAmount: $("#xp-amount"),
  xpBalance: $("#xp-balance"),
  btnOpenShop: $("#btn-open-shop"),
  soundEnabled: $("#sound-enabled"),
  btnStart: $("#btn-start"),
  heroImg: $("#hero-img"),
  advCanvas: $("#adv-canvas"),
  advLines: $("#adv-lines"),
  advNodes: $("#adv-nodes"),
  advModal: $("#adv-modal"),
  modalBackdrop: $("#modal-backdrop"),
  modalClose: $("#modal-close"),
  modalPhoto: $("#modal-photo"),
  modalImg: $("#modal-img"),
  modalPhotoPh: $("#modal-photo-ph"),
  modalTitle: $("#modal-title"),
  modalStory: $("#modal-story"),
  modalQuest: $("#modal-quest"),
  modalQuestObjective: $("#modal-quest-objective"),
  modalQuestReward: $("#modal-quest-reward"),
  modalPs: $("#modal-ps"),
  btnClaim: $("#btn-claim"),
  modalClaimed: $("#modal-claimed"),
  shopList: $("#shop-list"),
  mcToast: $("#mc-toast"),
  mcToastIcon: $("#mc-toast-icon"),
  mcToastTitle: $("#mc-toast-title"),
  mcToastDesc: $("#mc-toast-desc"),
  mcToastXp: $("#mc-toast-xp"),
  xpFlyLayer: $("#xp-fly-layer"),
  forbiddenHint: $("#forbidden-hint"),
  giftStage: $("#gift-stage"),
  giftFigure: $("#gift-figure"),
  giftMessage: $("#gift-message"),
  giftMessageText: $("#gift-message-text"),
  btnGiftBack: $("#btn-gift-back"),
  giftActions: $("#gift-actions"),
  giftTagline: $("#gift-tagline"),
  btnEarn: $("#btn-earn"),
  earnPanel: $("#earn-panel"),
  earnSnakeCanvas: $("#earn-snake-canvas"),
  earnProgress: $("#earn-progress"),
  snakeOverlay: $("#snake-overlay"),
  btnSnakeRestart: $("#btn-snake-restart"),
  btnEarnClose: $("#btn-earn-close"),
  shopEarn: $("#shop-earn"),
};

const screens = {
  start: $("#screen-start"),
  advancements: $("#screen-advancements"),
  shop: $("#screen-shop"),
  gift: $("#screen-gift"),
  final: $("#screen-final"),
};

let activeAchievementId = null;
let lastVisibleIds = new Set();
let lastLineKeys = new Set();
let treeRevealInitialized = false;
let nodeLayoutPos = new Map();

function showScreen(name) {
  Object.entries(screens).forEach(([k, el]) => {
    el.classList.toggle("active", k === name);
  });
  const showHud = name !== "start";
  els.hud.classList.toggle("hidden", !showHud);
  updateShopButton();
}

function updateShopButton() {
  const shopReady = achievementsForShop().every((a) =>
    state.claimed.has(a.id)
  );
  const wasHidden = els.btnOpenShop.classList.contains("hidden");
  els.btnOpenShop.classList.toggle("hidden", !shopReady);
  if (!shopReady) {
    els.btnOpenShop.classList.remove("hud-shop-btn--cta");
    return;
  }
  if (wasHidden) {
    els.btnOpenShop.classList.remove("hud-shop-btn--cta");
    void els.btnOpenShop.offsetWidth;
    els.btnOpenShop.classList.add("hud-shop-btn--cta");
  }
}

function save() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        xp: state.xp,
        claimed: [...state.claimed],
        opened: [...state.opened],
        purchased: [...state.purchased],
        finalOpened: state.finalOpened,
        divanEarned: state.divanEarned,
      })
    );
  } catch (_) {}
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    state.xp = d.xp ?? 0;
    state.claimed = new Set(d.claimed ?? []);
    state.opened = new Set(d.opened ?? []);
    state.purchased = new Set(d.purchased ?? []);
    state.finalOpened = !!d.finalOpened;
    state.divanEarned = !!d.divanEarned;
    state.claimed.delete("step-6");
    if (
      !state.finalOpened &&
      (state.claimed.has("step-7") || state.opened.has("step-7"))
    ) {
      state.finalOpened = true;
    }
    ["palais", "spep-2"].forEach((oldId) => {
      if (state.claimed.has(oldId)) {
        state.claimed.delete(oldId);
        state.claimed.add("friendship");
      }
    });
  } catch (_) {}
}

const BirthdayFX = (() => {
  let raf = null;
  let particles = [];
  let canvas = null;
  let ctx = null;

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawnParticle() {
    const colors = ["#ff6b9d", "#ffd93d", "#6bcb77", "#4d96ff", "#c77dff", "#ff9f43"];
    return {
      x: Math.random() * canvas.width,
      y: -12 - Math.random() * 40,
      w: 6 + Math.random() * 8,
      h: 10 + Math.random() * 6,
      vy: 2 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 2.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }

  function loop() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > canvas.height + 20) {
        Object.assign(p, spawnParticle());
        p.y = -10;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    raf = requestAnimationFrame(loop);
  }

  return {
    start() {
      const layer = document.getElementById("birthday-fx");
      if (!layer) return;
      layer.classList.remove("hidden");
      canvas = layer.querySelector("#birthday-confetti");
      if (!canvas) return;
      ctx = canvas.getContext("2d");
      resize();
      particles = Array.from({ length: 100 }, spawnParticle);
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
      if (!BirthdayFX._onResize) {
        BirthdayFX._onResize = () => resize();
        window.addEventListener("resize", BirthdayFX._onResize);
      }
    },
    stop() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = null;
      }
      particles = [];
      const layer = document.getElementById("birthday-fx");
      if (layer) layer.classList.add("hidden");
      if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
})();

function resetAll() {
  state.xp = 0;
  state.claimed.clear();
  state.opened.clear();
  state.purchased.clear();
  state.finalOpened = false;
  state.divanEarned = false;
  lastVisibleIds = new Set();
  lastLineKeys = new Set();
  treeRevealInitialized = false;
  BirthdayFX.stop();
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("nazalada-v2");
}

function isSoundOn() {
  return els.soundEnabled.checked;
}

function setXpDisplay(value) {
  els.xpAmount.textContent = value;
}

function animateXpCount(from, to) {
  const dur = 450;
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - (1 - t) ** 3;
    setXpDisplay(Math.round(from + (to - from) * eased));
    if (t < 1) requestAnimationFrame(tick);
    else els.xpBalance.classList.remove("xp-balance--pulse");
  }
  els.xpBalance.classList.add("xp-balance--pulse");
  requestAnimationFrame(tick);
}

function flyXpToBalance(fromX, fromY) {
  return new Promise((resolve) => {
    const balRect = els.xpBalance.getBoundingClientRect();
    const ex = balRect.left + balRect.width / 2;
    const ey = balRect.top + balRect.height / 2;

    const fly = document.createElement("div");
    fly.className = "xp-fly";
    fly.textContent = `+${XP_PER_ACHIEVEMENT} XP`;
    els.xpFlyLayer.appendChild(fly);

    const dx = ex - fromX;
    const dy = ey - fromY;
    const dist = Math.hypot(dx, dy) || 1;
    const curve = Math.min(90, dist * 0.35);
    const cx = (fromX + ex) / 2 + (-dy / dist) * curve;
    const cy = (fromY + ey) / 2 + (dx / dist) * curve;

    const duration = 950;
    const start = performance.now();

    function setPos(x, y, scale, opacity) {
      fly.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
      fly.style.opacity = String(opacity);
    }

    setPos(fromX, fromY, 1, 1);

    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - t) ** 2.2;
      const u = 1 - eased;
      const x = u * u * fromX + 2 * u * eased * cx + eased * eased * ex;
      const y = u * u * fromY + 2 * u * eased * cy + eased * eased * ey;
      const scale = 1 - eased * 0.45;
      const opacity = 1 - eased * 0.85;
      setPos(x, y, scale, opacity);

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        fly.remove();
        if (isSoundOn()) AudioFX.xpLand();
        resolve();
      }
    }

    requestAnimationFrame(tick);
  });
}

function getNodeScreenCenter(nodeId) {
  const btn = els.advNodes.querySelector(`[data-id="${nodeId}"]`);
  if (!btn) return null;
  const r = btn.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

function showMcToast(achievement) {
  return new Promise((resolve) => {
    els.mcToastIcon.textContent = achievement.icon || "🏆";
    els.mcToastTitle.textContent = achievement.title;
    els.mcToastDesc.textContent = achievement.toastDesc;
    els.mcToastXp.textContent = `+${XP_PER_ACHIEVEMENT} XP`;

    els.mcToast.classList.remove("hidden", "mc-toast--hide");
    requestAnimationFrame(() => {
      els.mcToast.classList.add("mc-toast--show");
    });

    if (isSoundOn()) AudioFX.achievement();

    clearTimeout(showMcToast._in);
    clearTimeout(showMcToast._out);
    showMcToast._in = setTimeout(() => {
      els.mcToast.classList.remove("mc-toast--show");
      els.mcToast.classList.add("mc-toast--hide");
      showMcToast._out = setTimeout(() => {
        els.mcToast.classList.add("hidden");
        els.mcToast.classList.remove("mc-toast--hide");
        resolve();
      }, 400);
    }, 4800);
  });
}

function getNodeLayout(id) {
  return nodeLayoutPos.get(id) || NODE_MAP[id] || { x: 50, y: 50 };
}

function computeNodeLayout(achievements) {
  const pos = new Map();
  achievements.forEach((a) => pos.set(a.id, { x: a.x, y: a.y }));

  const ids = [...achievements]
    .sort((a, b) => a.y - b.y || a.x - b.x)
    .map((a) => a.id);
  const Y_STEP = 11;
  const MIN_DX = 22;
  const MIN_DY = 13;

  for (let pass = 0; pass < 16; pass++) {
    let changed = false;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const pa = pos.get(ids[i]);
        const pb = pos.get(ids[j]);
        if (
          Math.abs(pa.x - pb.x) < MIN_DX &&
          Math.abs(pa.y - pb.y) < MIN_DY
        ) {
          if (pa.y <= pb.y) {
            pb.y = Math.min(92, pa.y + Y_STEP);
          } else {
            pa.y = Math.min(92, pb.y + Y_STEP);
          }
          changed = true;
        }
      }
    }
    if (!changed) break;
  }
  return pos;
}

function renderLines() {
  const w = els.advCanvas.clientWidth;
  const h = els.advCanvas.clientHeight;
  els.advLines.setAttribute("viewBox", `0 0 ${w} ${h}`);

  const lineKeys = collectLineKeys();
  const newLineKeys = treeRevealInitialized
    ? [...lineKeys].filter((k) => !lastLineKeys.has(k))
    : [];
  lastLineKeys = lineKeys;

  const lines = [];
  getAllTreeNodes().forEach((node) => {
    (node.connectsTo || []).forEach((parentId) => {
      const parent = NODE_MAP[parentId];
      if (!parent || !isAchievementVisible(node) || !isAchievementVisible(parent)) {
        return;
      }
      const key = `${parentId}->${node.id}`;
      const p1 = getNodeLayout(parentId);
      const p2 = getNodeLayout(node.id);
      const x1 = (p1.x / 100) * w;
      const y1 = (p1.y / 100) * h;
      const x2 = (p2.x / 100) * w;
      const y2 = (p2.y / 100) * h;
      const spawn = newLineKeys.includes(key) ? ' class="adv-line--spawn"' : "";
      lines.push(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${spawn} />`
      );
    });
  });

  els.advLines.innerHTML = lines.join("");
}

function showForbiddenHint(anchorEl) {
  const hint = els.forbiddenHint;
  if (!hint || !anchorEl) return;

  const r = anchorEl.getBoundingClientRect();
  hint.style.left = `${r.left + r.width / 2}px`;
  hint.style.top = `${r.top}px`;
  hint.classList.remove("hidden");
  requestAnimationFrame(() => hint.classList.add("forbidden-hint--show"));

  clearTimeout(showForbiddenHint._hide);
  showForbiddenHint._hide = setTimeout(() => {
    hint.classList.remove("forbidden-hint--show");
    setTimeout(() => hint.classList.add("hidden"), 350);
  }, 1100);

  if (isSoundOn()) AudioFX.wrong();
}

function renderAdvancementTree() {
  const visible = getVisibleAchievements();
  const visibleIds = new Set(visible.map((a) => a.id));
  const newlyRevealed = treeRevealInitialized
    ? visible.filter((a) => !lastVisibleIds.has(a.id)).map((a) => a.id)
    : [];
  lastVisibleIds = visibleIds;
  if (!treeRevealInitialized) treeRevealInitialized = true;

  nodeLayoutPos = computeNodeLayout(visible);

  els.advNodes.innerHTML = "";

  visible.forEach((ach) => {
    const claimed = state.claimed.has(ach.id);
    const spawnIndex = newlyRevealed.indexOf(ach.id);

    const btn = document.createElement("button");
    btn.type = "button";

    let nodeClass = "adv-node";
    if (claimed) {
      if (ach.isFinal) {
        nodeClass += " adv-node--claimed adv-node--claimed-final";
      } else if (ach.secret) {
        nodeClass += " adv-node--claimed adv-node--claimed-secret";
      } else {
        nodeClass += " adv-node--claimed";
      }
    } else if (ach.isFinal) {
      nodeClass += state.finalOpened
        ? " adv-node--final-seen"
        : " adv-node--final";
    } else if (ach.secret) {
      nodeClass += " adv-node--secret";
    } else {
      nodeClass += " adv-node--ready";
    }

    if (spawnIndex >= 0) {
      nodeClass += " adv-node--spawn";
      btn.style.animationDelay = `${spawnIndex * 140}ms`;
    }

    const layout = getNodeLayout(ach.id);
    btn.className = nodeClass;
    btn.style.left = `${layout.x}%`;
    btn.style.top = `${layout.y}%`;
    btn.dataset.id = ach.id;
    btn.title = claimed ? ach.title.trim() : "???";

    const displayIcon = claimed ? ach.icon : "?";
    let pulseClass = "";
    if (!claimed) {
      if (ach.isFinal && !state.finalOpened) {
        pulseClass = "adv-node__pulse adv-node__pulse--legendary";
      } else if (ach.isFinal && state.finalOpened) {
        pulseClass = "";
      } else if (ach.secret) {
        pulseClass = "adv-node__pulse adv-node__pulse--secret";
      } else {
        pulseClass = "adv-node__pulse adv-node__pulse--green";
      }
    }

    btn.innerHTML = `
      <span class="adv-node__frame">
        <span class="adv-node__icon">${displayIcon}</span>
        ${claimed ? '<span class="adv-node__check">✓</span>' : `<span class="${pulseClass}"></span>`}
      </span>
    `;
    btn.addEventListener("click", () => {
      if (!canOpenAchievement(ach.id)) {
        showForbiddenHint(btn);
        return;
      }
      openModal(ach.id);
    });
    els.advNodes.appendChild(btn);
  });

  getVisibleLockedNodes().forEach((node) => {
    const el = document.createElement("div");
    el.className = "adv-node adv-node--locked";
    el.style.left = `${node.x}%`;
    el.style.top = `${node.y}%`;
    el.title = "???";
    el.innerHTML = `
      <span class="adv-node__frame">
        <span class="adv-node__icon">?</span>
      </span>
    `;
    els.advNodes.appendChild(el);
  });

  requestAnimationFrame(renderLines);
}

function octoberCalendarCellsHtml() {
  const year = 2026;
  const month = 9;
  const firstDow = new Date(year, month, 1).getDay();
  const mondayFirst = firstDow === 0 ? 6 : firstDow - 1;
  const daysInMonth = 31;
  const jokes = {
    1: "старт",
    9: "почти",
    11: "опоздал",
    31: "🎃",
  };
  let html = "";
  let day = 1;
  for (let i = 0; i < 42; i++) {
    if (i < mondayFirst || day > daysInMonth) {
      html += '<span class="rofl-cal__day rofl-cal__day--empty" aria-hidden="true"></span>';
      continue;
    }
    const n = day;
    const isBoss = n === 10;
    const cls = isBoss
      ? "rofl-cal__day rofl-cal__day--boss"
      : "rofl-cal__day";
    const joke = jokes[n] ? `<small>${jokes[n]}</small>` : "";
    const fire = isBoss ? '<span class="rofl-cal__fire" aria-hidden="true">🔥</span>' : "";
    html += `<span class="${cls}"><b>${n}</b>${joke}${fire}</span>`;
    day++;
  }
  return html;
}

function renderModalPhotoFrame(achievement) {
  const wrap = els.modalPhoto;
  const isMeme = achievement.frame === "meme-circle";
  const isYacht = achievement.frame === "yacht-party";
  const isVegas = achievement.frame === "vegas-purple";
  const isBirthday = achievement.frame === "birthday";
  const isRoflCal = achievement.frame === "rofl-calendar";

  if (isRoflCal) {
    wrap.className = "adv-modal__photo adv-modal__photo--rofl-cal";
    wrap.innerHTML = `
      <div class="rofl-cal">
        <div class="rofl-cal__titlebar">
          <span class="rofl-cal__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="rofl-cal__title">Календарь_Mak1ch.exe</span>
          <span class="rofl-cal__xp" aria-hidden="true">XP</span>
        </div>
        <p class="rofl-cal__ribbon">⚠️ ОФИЦИАЛЬНОЕ НАПОМИНАНИЕ ⚠️</p>
        <div class="rofl-cal__sticky" aria-hidden="true">10.10<br/>ДР!!!</div>
        <div class="rofl-cal__sheet">
          <p class="rofl-cal__month">Октябрь <span>2026</span></p>
          <div class="rofl-cal__weekdays" aria-hidden="true">
            <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span>
          </div>
          <div class="rofl-cal__grid">${octoberCalendarCellsHtml()}</div>
        </div>
        <p class="rofl-cal__footer">🗓️ выделено: <strong>10 октября</strong> · tier: критический ивент</p>
      </div>
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else if (isBirthday) {
    wrap.className = "adv-modal__photo adv-modal__photo--birthday";
    wrap.innerHTML = `
      <div class="birthday-frame">
        <p class="birthday-frame__banner">🎈 HAPPY BIRTHDAY 🎈</p>
        <p class="birthday-frame__sub">Nazalada · legendary drop · tier SSS</p>
        <div class="birthday-frame__balloons" aria-hidden="true">
          <span>🎈</span><span>🎈</span><span>🎈</span>
        </div>
        <div class="birthday-frame__cake-row" aria-hidden="true">🕯️🎂🕯️</div>
        <div class="birthday-frame__photo-wrap">
          <div class="birthday-frame__sparkle birthday-frame__sparkle--1" aria-hidden="true">✨</div>
          <div class="birthday-frame__ring">
            <img id="modal-img" alt="" />
          </div>
          <div class="birthday-frame__sparkle birthday-frame__sparkle--2" aria-hidden="true">⭐</div>
        </div>
        <span class="birthday-frame__deco birthday-frame__deco--1" aria-hidden="true">🎉</span>
        <span class="birthday-frame__deco birthday-frame__deco--2" aria-hidden="true">🥳</span>
        <span class="birthday-frame__deco birthday-frame__deco--3" aria-hidden="true">🎁</span>
        <p class="birthday-frame__caption">+9999 к настроению · buff: веселье</p>
      </div>
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else if (isVegas) {
    wrap.className = "adv-modal__photo adv-modal__photo--vegas";
    wrap.innerHTML = `
      <div class="vegas-frame">
        <p class="vegas-frame__neon">★ WROCŁAW VEGAS ★</p>
        <p class="vegas-frame__sub">Open'er Fest · DIY Slots Edition</p>
        <div class="vegas-frame__reels" aria-hidden="true">
          <span>🍒</span><span>🍋</span><span>🍇</span>
        </div>
        <div class="vegas-frame__machine">
          <div class="vegas-frame__machine-top">777</div>
          <div class="vegas-frame__ring">
            <img id="modal-img" alt="" />
          </div>
          <div class="vegas-frame__machine-bot">PULL · SMOKE · WIN</div>
        </div>
        <span class="vegas-frame__deco vegas-frame__deco--1" aria-hidden="true">🎰</span>
        <span class="vegas-frame__deco vegas-frame__deco--2" aria-hidden="true">💜</span>
        <span class="vegas-frame__deco vegas-frame__deco--3" aria-hidden="true">🚬</span>
        <p class="vegas-frame__jackpot">J A C K P O T</p>
        <p class="vegas-frame__caption">Mak1ch за автоматом · tier legendary</p>
      </div>
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else if (isYacht) {
    wrap.className = "adv-modal__photo adv-modal__photo--yacht";
    wrap.innerHTML = `
      <div class="yacht-frame">
        <p class="yacht-frame__banner">⚓ SALTY BAY YACHT CLUB ⚓</p>
        <p class="yacht-frame__sub">официальный друг Mak1ch'a · tier S</p>
        <div class="yacht-frame__photo-wrap">
          <div class="yacht-frame__rope yacht-frame__rope--l" aria-hidden="true"></div>
          <div class="yacht-frame__photo">
            <img id="modal-img" alt="" />
          </div>
          <div class="yacht-frame__rope yacht-frame__rope--r" aria-hidden="true"></div>
        </div>
        <span class="yacht-frame__hand yacht-frame__hand--l" aria-hidden="true">🙌</span>
        <span class="yacht-frame__hand yacht-frame__hand--r" aria-hidden="true">🙌</span>
        <span class="yacht-frame__sticker" aria-hidden="true">GG BRO</span>
        <span class="yacht-frame__sticker yacht-frame__sticker--2" aria-hidden="true">🎧</span>
        <p class="yacht-frame__caption">радость Mak1ch'a: +1000%</p>
      </div>
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else if (isMeme) {
    wrap.className = "adv-modal__photo adv-modal__photo--meme-circle";
    wrap.innerHTML = `
      <div class="meme-circle">
        <p class="meme-circle__ribbon">★ РЕДЧАЙШИЙ ДРОП ★</p>
        <p class="meme-circle__subtitle">Лоб Mak1ch'a · Limited Edition</p>
        <div class="meme-circle__glow" aria-hidden="true"></div>
        <div class="meme-circle__ring">
          <div class="meme-circle__ring-spin" aria-hidden="true"></div>
          <div class="meme-circle__ring-inner">
            <img id="modal-img" alt="" />
          </div>
        </div>
        <span class="meme-circle__deco meme-circle__deco--1" aria-hidden="true">😎</span>
        <span class="meme-circle__deco meme-circle__deco--2" aria-hidden="true">🔥</span>
        <span class="meme-circle__deco meme-circle__deco--3" aria-hidden="true">✨</span>
        <span class="meme-circle__deco meme-circle__deco--4" aria-hidden="true">🗿</span>
        <p class="meme-circle__label">+9999 к лбу</p>
        <p class="meme-circle__caption">кружочек · 31.12.2024</p>
      </div>
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else if (achievement.imagePortrait) {
    wrap.className = "adv-modal__photo adv-modal__photo--portrait";
    wrap.innerHTML = `
      <img src="" alt="" id="modal-img" />
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else if (achievement.video) {
    wrap.className = "adv-modal__photo adv-modal__photo--video";
    wrap.innerHTML = `
      <video id="modal-video" playsinline controls preload="metadata"></video>
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  } else {
    wrap.className = "adv-modal__photo";
    wrap.innerHTML = `
      <img src="" alt="" id="modal-img" />
      <div class="adv-modal__photo-ph hidden" id="modal-photo-ph"></div>
    `;
  }

  els.modalImg = $("#modal-img");
  els.modalVideo = $("#modal-video");
  els.modalPhotoPh = $("#modal-photo-ph");
}

function setupModalMedia(achievement) {
  renderModalPhotoFrame(achievement);

  if (achievement.frame === "rofl-calendar") {
    els.modalImg = null;
    els.modalVideo = null;
    els.modalPhotoPh = $("#modal-photo-ph");
    if (els.modalPhotoPh) els.modalPhotoPh.classList.add("hidden");
    return;
  }

  const phText = achievement.video
    ? `🎬 ${achievement.video}`
    : `📷 ${achievement.image}`;
  els.modalPhotoPh.textContent = phText;

  if (achievement.video && els.modalVideo) {
    const v = els.modalVideo;
    v.style.display = "block";
    if (achievement.image) v.poster = achievement.image;

    const onOk = () => {
      v.style.display = "block";
      els.modalPhotoPh.classList.add("hidden");
    };
    const onFail = () => {
      v.style.display = "none";
      els.modalPhotoPh.classList.remove("hidden");
    };

    v.onloadeddata = onOk;
    v.onerror = onFail;
    v.src = achievement.video;
    v.load();

    if (v.readyState >= 2) onOk();
    return;
  }

  if (!els.modalImg) return;

  els.modalImg.style.display = "block";
  els.modalPhotoPh.classList.add("hidden");
  els.modalImg.alt = achievement.title;

  const onLoad = () => {
    els.modalImg.style.display = "block";
    els.modalPhotoPh.classList.add("hidden");
  };
  const onErr = () => {
    els.modalImg.style.display = "none";
    els.modalPhotoPh.classList.remove("hidden");
  };

  els.modalImg.onload = onLoad;
  els.modalImg.onerror = onErr;
  els.modalImg.src = achievement.image;

  if (els.modalImg.complete) {
    els.modalImg.naturalWidth > 0 ? onLoad() : onErr();
  }
}

function openModal(id) {
  const ach = NODE_MAP[id];
  if (!ach || ach.locked) return;
  if (!isAchievementVisible(ach) || !canOpenAchievement(id)) return;

  activeAchievementId = id;
  const claimed = state.claimed.has(id);
  state.opened.add(id);

  const isFinalOpen = ach.isFinal;
  const firstFinalOpen = isFinalOpen && !state.finalOpened;

  if (isFinalOpen && !state.finalOpened) {
    state.finalOpened = true;
    save();
    renderAdvancementTree();
  }

  els.modalTitle.textContent = `${ach.icon} ${ach.title}`;

  const isQuest = ach.type === "quest" && ach.questObjective;

  if (isQuest) {
    els.modalStory.classList.add("hidden");
    els.modalQuest.classList.remove("hidden");
    els.modalQuestObjective.textContent = ach.questObjective;
    els.modalQuestReward.textContent = ach.questReward || "";
  } else {
    els.modalStory.classList.remove("hidden");
    els.modalQuest.classList.add("hidden");
    els.modalStory.textContent = ach.story || "";
  }

  if (ach.ps) {
    els.modalPs.textContent = `P.S. ${ach.ps}`;
    els.modalPs.classList.remove("hidden");
  } else {
    els.modalPs.textContent = "";
    els.modalPs.classList.add("hidden");
  }
  setupModalMedia(ach);

  const deferred = ach.deferred && !claimed;
  els.btnClaim.classList.toggle("hidden", claimed || deferred);
  els.modalClaimed.classList.toggle("hidden", !claimed && !deferred);
  if (deferred) {
    els.modalClaimed.textContent = "Выполнишь позже — награда пока недоступна";
  } else {
    els.modalClaimed.textContent = "Уже получено";
  }

  els.advModal.classList.toggle("adv-modal--birthday", !!isFinalOpen);
  els.advModal.classList.remove("hidden");

  if (isFinalOpen) {
    BirthdayFX.start();
    if (isSoundOn()) {
      AudioFX.stopBg();
      if (firstFinalOpen) AudioFX.happyBirthday();
    }
  } else if (isSoundOn()) {
    AudioFX.click();
  }
}

function closeModal() {
  const v = document.getElementById("modal-video");
  if (v) {
    v.pause();
    v.removeAttribute("src");
  }
  BirthdayFX.stop();
  els.advModal.classList.remove("adv-modal--birthday");
  els.advModal.classList.add("hidden");
  activeAchievementId = null;
  if (
    screens.advancements.classList.contains("active") &&
    isSoundOn()
  ) {
    AudioFX.startBg();
  }
}

async function claimReward() {
  if (!activeAchievementId || state.claimed.has(activeAchievementId)) return;

  const ach = NODE_MAP[activeAchievementId];
  if (!ach || !ach.title || ach.deferred) return;

  const claimId = activeAchievementId;
  const origin = getNodeScreenCenter(claimId);

  state.claimed.add(claimId);
  const prevXp = state.xp;
  state.xp += XP_PER_ACHIEVEMENT;
  save();

  els.btnClaim.classList.add("hidden");
  els.modalClaimed.classList.remove("hidden");

  closeModal();
  renderAdvancementTree();
  updateShopButton();

  const toastPromise = showMcToast(ach);

  if (origin) {
    await flyXpToBalance(origin.x, origin.y);
  }

  await toastPromise;
  animateXpCount(prevXp, state.xp);
}

function setupHeroImage() {
  els.heroImg.onerror = () => {
    els.heroImg.style.display = "none";
    $("#hero-photo").classList.add("hero-photo--placeholder");
  };
}

function resetGiftStage() {
  els.giftStage?.classList.remove(
    "gift-stage--spin",
    "gift-stage--open",
    "gift-stage--figure",
    "gift-stage--party",
    "gift-stage--message"
  );
  els.giftFigure?.classList.add("hidden");
  els.giftMessage?.classList.add("hidden");
  els.giftActions?.classList.add("hidden");
  els.giftTagline?.classList.add("hidden");
  document.getElementById("gift-fx-layer")?.classList.remove("gift-fx-layer--on");
  BirthdayFX.stop();
}

function playGiftReveal() {
  const stage = els.giftStage;
  const figure = els.giftFigure;
  const message = els.giftMessage;
  const fxLayer = document.getElementById("gift-fx-layer");
  if (!stage || !els.giftMessageText) return;

  resetGiftStage();
  els.giftMessageText.textContent = CONGRATS_MESSAGE;
  showScreen("gift");

  requestAnimationFrame(() => {
    stage.classList.add("gift-stage--spin");
    if (isSoundOn()) AudioFX.partyPop();
  });

  setTimeout(() => {
    stage.classList.remove("gift-stage--spin");
    stage.classList.add("gift-stage--open");
    fxLayer?.classList.add("gift-fx-layer--on");
    BirthdayFX.start();
    if (isSoundOn()) {
      AudioFX.fanfare();
      AudioFX.partyPop();
    }
  }, 1500);

  setTimeout(() => {
    els.giftTagline?.classList.remove("hidden");
    stage.classList.add("gift-stage--party");
  }, 2000);

  setTimeout(() => {
    figure?.classList.remove("hidden");
    stage.classList.add("gift-stage--figure");
    if (isSoundOn()) AudioFX.applause();
  }, 2800);

  setTimeout(() => {
    stage.classList.add("gift-stage--message");
    message?.classList.remove("hidden");
    els.giftActions?.classList.remove("hidden");
    if (isSoundOn()) AudioFX.achievement();
  }, 4200);
}

function updateEarnProgress() {
  if (!els.earnProgress) return;
  els.earnProgress.textContent = state.divanEarned
    ? String(BONUS_XP_TOTAL)
    : els.earnProgress.textContent || "0";
}

function completeSnakeWin() {
  if (state.divanEarned) return;
  state.divanEarned = true;
  const prev = state.xp;
  state.xp += BONUS_XP_TOTAL;
  save();
  animateXpCount(prev, state.xp);
  if (isSoundOn()) AudioFX.achievement();
  updateEarnUI();
  renderShop();
}

function initSnakeEarn() {
  if (!els.earnSnakeCanvas || typeof SnakeEarn === "undefined") return;
  SnakeEarn.init({
    canvas: els.earnSnakeCanvas,
    scoreEl: els.earnProgress,
    overlayEl: els.snakeOverlay,
    onWin: completeSnakeWin,
  });
}

function shouldShowEarnBlock() {
  return !state.purchased.has("congrats") && !state.divanEarned;
}

function updateEarnUI() {
  if (!els.shopEarn || !els.btnEarn) return;

  const show = shouldShowEarnBlock();
  els.shopEarn.classList.toggle("hidden", !show);
  els.btnEarn.disabled = !show;
  els.btnEarn.textContent = "ЗАРАБОТАТЬ";
  updateEarnProgress();
}

function openEarnPanel() {
  if (!shouldShowEarnBlock()) return;

  initSnakeEarn();
  const panel = els.earnPanel;
  const wrap = els.shopEarn;
  if (!panel || !wrap) return;

  wrap.classList.add("shop-earn--open");
  panel.classList.remove("hidden");
  panel.classList.remove("earn-panel--open");

  panel.offsetHeight;
  panel.classList.add("earn-panel--open");

  requestAnimationFrame(() => {
    SnakeEarn.resize();
    SnakeEarn.start();
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function closeEarnPanel() {
  const panel = els.earnPanel;
  const wrap = els.shopEarn;
  if (!panel) return;
  if (typeof SnakeEarn !== "undefined") SnakeEarn.stop();
  wrap?.classList.remove("shop-earn--open");
  panel.classList.remove("earn-panel--open");
  setTimeout(() => {
    if (!panel.classList.contains("earn-panel--open")) {
      panel.classList.add("hidden");
    }
  }, 300);
}

function bindShopEarnEvents() {
  if (window.__earnBound) return;
  window.__earnBound = true;

  document.addEventListener("click", (e) => {
    if (!screens.shop?.classList.contains("active")) return;

    if (e.target.closest("#btn-earn")) {
      e.preventDefault();
      e.stopPropagation();
      openEarnPanel();
      if (isSoundOn()) AudioFX.click();
      return;
    }
    if (e.target.closest("#btn-earn-close")) {
      e.preventDefault();
      closeEarnPanel();
      return;
    }
    if (e.target.closest("#btn-snake-restart")) {
      e.preventDefault();
      if (typeof SnakeEarn !== "undefined") SnakeEarn.start();
      if (isSoundOn()) AudioFX.click();
    }
  });
}

function bindReplayButtons() {
  document.querySelectorAll("[data-replay]").forEach((btn) => {
    if (btn.dataset.replayBound) return;
    btn.dataset.replayBound = "1";
    btn.addEventListener("click", () => {
      if (!confirm("Сбросить весь прогресс и начать сначала?")) return;
      AudioFX.stopBg();
      resetAll();
      setXpDisplay(0);
      closeEarnPanel();
      resetGiftStage();
      showScreen("start");
    });
  });
}

function renderShop() {
  bindShopEarnEvents();
  bindReplayButtons();
  updateEarnUI();

  els.shopList.innerHTML = SHOP_ITEMS.map((item) => {
    const bought = state.purchased.has(item.id);
    const canAfford = state.xp >= item.cost;
    return `
      <li class="shop-item ${bought ? "shop-item--bought" : ""}">
        <span class="shop-item__icon">${item.icon}</span>
        <div class="shop-item__info">
          <strong>${item.name}</strong>
          <span>${item.desc}</span>
        </div>
        <button
          type="button"
          class="btn btn--shop"
          data-id="${item.id}"
          ${!bought && !canAfford ? "disabled" : ""}
        >
          ${bought ? "Открыть подарок" : `${item.cost} XP`}
        </button>
      </li>
    `;
  }).join("");

  els.shopList.querySelectorAll(".btn--shop").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const item = SHOP_ITEMS.find((x) => x.id === id);
      if (!item) return;

      if (state.purchased.has(id)) {
        playGiftReveal();
        return;
      }
      if (state.xp < item.cost) return;

      const prev = state.xp;
      state.xp -= item.cost;
      state.purchased.add(id);
      save();
      animateXpCount(prev, state.xp);
      renderShop();
      setTimeout(() => playGiftReveal(), 400);
    });
  });
}

function openAdvancements() {
  if (isSoundOn()) {
    AudioFX.resume();
    AudioFX.startBg();
  }
  showScreen("advancements");
  renderAdvancementTree();
}

els.btnStart.addEventListener("click", () => {
  if (isSoundOn()) AudioFX.startBg();
  openAdvancements();
});

els.soundEnabled.addEventListener("change", () => {
  const on = isSoundOn();
  AudioFX.setEnabled(on);
  if (on) AudioFX.startBg();
});

els.btnOpenShop.addEventListener("click", () => {
  els.btnOpenShop.classList.remove("hud-shop-btn--cta");
  showScreen("shop");
  renderShop();
});

bindShopEarnEvents();

els.btnGiftBack?.addEventListener("click", () => {
  resetGiftStage();
  showScreen("advancements");
  renderAdvancementTree();
});

els.modalClose.addEventListener("click", closeModal);
els.modalBackdrop.addEventListener("click", closeModal);
els.btnClaim.addEventListener("click", claimReward);

window.addEventListener("resize", () => {
  if (screens.advancements.classList.contains("active")) renderAdvancementTree();
  if (screens.shop?.classList.contains("active") && typeof SnakeEarn !== "undefined") {
    SnakeEarn.resize();
  }
});

load();
setXpDisplay(state.xp);
setupHeroImage();
bindShopEarnEvents();
bindReplayButtons();
initSnakeEarn();
updateShopButton();
updateEarnUI();

if (state.claimed.size > 0 || state.xp > 0) {
  els.hud.classList.remove("hidden");
}
