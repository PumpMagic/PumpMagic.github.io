// Watch Out! — browser port of the 2005 CMU Graphics game (demo.cpp)
// by Daniel Spalding and Ryan Conway. Based on the original playfield and physics.
// Two looks: the new "hyper realistic" one, and the original 2005 sprites (press G).

(() => {
  'use strict';

  const SIZE = 304;            // walls tile 0..288 in 16px steps, so the playfield is 304x304
  // One pass of the original main loop. Pause(15) on Windows XP really slept ~16ms, then CMU
  // Graphics redrew every sprite, and moving added another Pause(15), so the 2005 game ran
  // somewhere around 35-40 steps a second. Raise this to slow the game down further.
  const GAME_TICK_MS = 25;
  const FX_TICK_MS = 1000 / 60; // animations and effects stay smooth at 60fps
  const FLOOR_Y = 269;         // ball rests here
  const FLOOR_TOP = 288;       // top edge of the floor wall
  const BALL_SIZE = FLOOR_TOP - FLOOR_Y;
  const BALL_GRAVITY = 0.5;
  const LAVA_TOP = FLOOR_TOP + (SIZE - FLOOR_TOP) / 2;
  const LAVA_Y = LAVA_TOP - BALL_SIZE;
  const BALL_HITBOX = { halfWidth: BALL_SIZE / 2, halfHeight: BALL_SIZE / 2 };
  const ICE_COUNT = 17;
  const ICE_WIDTH = 8;
  const ICE_HEIGHT = 16;
  const ICE_HITBOX = { halfWidth: ICE_WIDTH / 2, halfHeight: ICE_HEIGHT / 2 };
  const ICE_START_Y = 16;
  const ICE_RESET_Y = 276;
  const ICE_SHATTERED_Y = -100;
  const ICE_POINTS = 1;
  const DEATH_PAUSE_MS = 1000;
  const OH_NOES_FIRST_HAZARD_MS = 4000;
  const OH_NOES_HAZARD_INTERVAL_MS = 6000;
  const OH_NOES_HAZARD_JITTER_MS = 3000;
  const NUTCRACKER_WIDTH = 48; // three wall tiles
  const NUTCRACKER_HEIGHT = 128;
  const NUTCRACKER_PIVOT_X = NUTCRACKER_WIDTH / 2;
  const NUTCRACKER_PIVOT_Y = NUTCRACKER_HEIGHT / 2;
  const NUTCRACKER_MIN_X = 16;
  const NUTCRACKER_MAX_X = SIZE - NUTCRACKER_MIN_X - NUTCRACKER_WIDTH;
  const NUTCRACKER_WARNING_MS = 750;
  const NUTCRACKER_DROP_MS = 325;
  const NUTCRACKER_CLEAR_POINTS = 10;
  const NUTCRACKER_BOUNCE_DISTANCE = 40;
  const NUTCRACKER_BOUNCE_SPIN = 60 * Math.PI / 180; // radians per second
  const NUTCRACKER_FLAT_ANGLE = Math.PI / 2;
  const NUTCRACKER_BOUNCE_RISE = 52;
  const NUTCRACKER_BOUNCE_GRAVITY = 1160; // playfield pixels per second squared
  const NUTCRACKER_TIP_MS = 260;
  const NUTCRACKER_REST_MS = 180;
  const NUTCRACKER_FADE_MS = 540;
  const SHATTER_DEBRIS_MS = 380;
  const NUTCRACKER_FALL_DISTANCE = SIZE - ICE_START_Y + NUTCRACKER_HEIGHT;
  const NUTCRACKER_FALL_EXPONENT = 1.15;
  const NUTCRACKER_FLOOR_HIT_MS = NUTCRACKER_DROP_MS *
    Math.pow((FLOOR_TOP - ICE_START_Y) / NUTCRACKER_FALL_DISTANCE, 1 / NUTCRACKER_FALL_EXPONENT);
  const NUTCRACKER_HITBOXES = [
    { left: 8, right: 40, top: 0, bottom: 22 },          // hat
    { left: 6, right: 42, top: 22, bottom: 56 },         // head
    { left: 7, right: 41, top: 56, bottom: 92 },         // coat
    { left: 0, right: NUTCRACKER_WIDTH, top: 57, bottom: 88 }, // sleeves
    { left: 10, right: 38, top: 92, bottom: NUTCRACKER_HEIGHT }, // legs and boots
  ];
  // Santa's flight uses seconds and playfield pixels.
  const SANTA_START_X = -50;
  const SANTA_SPEED = 72;
  const SANTA_FIRST_DELAY_MS = 1000;
  const SANTA_EXIT_SECONDS = (SIZE + 44 - SANTA_START_X) / SANTA_SPEED;
  const GIFT_APEX_Y = ICE_START_Y + 15;
  const GIFT_MAX_FALL_SPEED = 100;
  const GIFT_GRAVITY = 157;
  const GIFT_BURST_SECONDS = 0.35;
  const GIFT_LANDING_POINTS = 3;
  const GIFT_SHAPES = [
    { halfWidth: 9, halfHeight: 9 },                // square
    { halfWidth: 12, halfHeight: 7 },               // rectangle
    { halfWidth: 9, halfHeight: 9, round: true },   // circle
  ];
  const SANTA_TOSSES = [
    { release: 0.8, spin: 2.65, wrap: '#dc5161', shade: '#982e4c', classicWrap: '#d52645' },
    { release: 1.6, spin: 2.35, wrap: '#9e83ec', shade: '#624caa', classicWrap: '#954cdb' },
    { release: 2.4, spin: -2.6, wrap: '#f29a43', shade: '#a65531', classicWrap: '#f38b24' },
    { release: 3.2, spin: -2.45, wrap: '#45b984', shade: '#247364', classicWrap: '#28b05d' },
  ];
  const FONT = 'Arial, Helvetica, sans-serif';
  const BLACK_FONT = '"Arial Black", "Arial Bold", Impact, sans-serif';
  const SILLY_FONT = '"Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive';

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  // ---- settings ----------------------------------------------------------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };
  let classic = store.get('watchout.graphics') === 'classic';

  // ---- sprites -----------------------------------------------------------
  const img = {};
  const spriteFiles = { ball: 'ball.jpg', ice: 'ice.jpg', wall: 'wall.jpg', ygglogo: 'ygglogo.jpg',
    classicHazards: 'classic-hazards.png' };
  const names = Object.keys(spriteFiles);
  const classicSpriteRegions = { nutcracker: [0, 0, 24, 64], sleigh: [26, 0, 60, 32] };
  const classicGiftSprites = new Map();
  let classicGodSprites;
  let loaded = 0;
  for (const n of names) {
    img[n] = new Image();
    img[n].onload = () => { if (++loaded === names.length) start(); };
    img[n].src = `assets/${spriteFiles[n]}`;
  }

  // ---- crisp scaling -----------------------------------------------------
  let scale = 1;
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    let avail;
    if (!touch) avail = Math.min(w - 32, h - 64);
    else if (h >= w) avail = Math.min(w - 16, h - 140);   // phone upright: controls underneath
    else avail = Math.min(h - 16, w - 2 * (190 + 18));    // phone sideways: controls on each side
    const css = Math.max(1, avail / SIZE);
    const dpr = window.devicePixelRatio || 1;
    scale = css * dpr;
    canvas.style.width = canvas.style.height = `${Math.floor(SIZE * css)}px`;
    canvas.width = canvas.height = Math.floor(SIZE * scale);
    art.rebuild();
  }

  // ---- input -------------------------------------------------------------
  const wasdByArrow = { ArrowUp: 'w', ArrowLeft: 'a', ArrowDown: 's', ArrowRight: 'd' };
  const wasdKeys = Object.values(wasdByArrow);
  const keyboardKey = key => key.length === 1 ? key.toLowerCase() : key;
  const held = new Set();
  const tapped = new Set(); // keys pressed since the last tick, so a quick tap is never missed
  window.addEventListener('keydown', (e) => {
    const key = keyboardKey(e.key);
    const modified = e.ctrlKey || e.metaKey || e.altKey;
    if (key === 'x' && !modified && e.target !== nameInput) {
      e.preventDefault();
      if (!e.repeat) toggleGodMode();
      return;
    }
    if (nameBoxOpen) { if (e.key === 'Escape') closeNameBox(false); return; } // typing a name
    const isWasd = wasdKeys.includes(key);
    if (isWasd && modified) return;
    if (isWasd || Object.hasOwn(wasdByArrow, key) || key === ' ') e.preventDefault();
    held.add(key);
    tapped.add(key);
    if (!e.repeat) onKeyPress(e.key);
  });
  window.addEventListener('keyup', (e) => held.delete(keyboardKey(e.key)));
  window.addEventListener('blur', () => { held.clear(); tapped.clear(); });
  // Keep the two keys separate so releasing one does not cancel the other.
  const activeKey = key => held.has(key) || tapped.has(key);
  const down = key => activeKey(key) || activeKey(wasdByArrow[key]);

  // ---- touch controls ----------------------------------------------------
  let touch = matchMedia('(pointer: coarse)').matches || /[?&]touch(=|&|$)/.test(location.search);
  function enableTouch() {
    if (touch && document.body.classList.contains('touch')) return;
    touch = true;
    document.body.classList.add('touch');
    if (loaded === names.length) resize();
  }
  if (touch) document.body.classList.add('touch');
  window.addEventListener('touchstart', enableTouch, { passive: true });

  // Stop the browser treating fast taps as "double-tap to zoom" (and pinches as zoom).
  // iPhone Safari ignores the CSS that's meant to do this, so it's done here too.
  // Pointer events still fire, which is what the controls listen to.
  const noZoom = (e) => { if (e.cancelable) e.preventDefault(); };
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1 || e.target.closest('#stage, #mode')) noZoom(e);
  }, { passive: false });
  document.addEventListener('touchmove', noZoom, { passive: false });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd < 400) noZoom(e);
    lastTouchEnd = now;
  }, { passive: false });
  document.addEventListener('dblclick', noZoom, { passive: false });
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, noZoom, { passive: false });

  function press(key) { held.add(key); tapped.add(key); onKeyPress(key); }
  function release(key) { held.delete(key); }

  // move pad: one finger can slide between left and right
  const pad = document.getElementById('pad');
  const padHalves = { ArrowLeft: pad.children[0], ArrowRight: pad.children[1] };
  const padFingers = new Map(); // pointerId -> key
  function padUpdate() {
    for (const k of ['ArrowLeft', 'ArrowRight']) {
      const on = [...padFingers.values()].includes(k);
      if (on && !held.has(k)) press(k);
      if (!on) release(k);
      padHalves[k].classList.toggle('on', on);
    }
  }
  function padKey(e) {
    const r = pad.getBoundingClientRect();
    return e.clientX < r.left + r.width / 2 ? 'ArrowLeft' : 'ArrowRight';
  }
  pad.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pad.setPointerCapture(e.pointerId);
    padFingers.set(e.pointerId, padKey(e));
    padUpdate();
  });
  pad.addEventListener('pointermove', (e) => {
    if (!padFingers.has(e.pointerId)) return;
    padFingers.set(e.pointerId, padKey(e));
    padUpdate();
  });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    pad.addEventListener(ev, (e) => { padFingers.delete(e.pointerId); padUpdate(); });
  }

  // jump button: hold it to keep bouncing, like holding the up arrow
  const jumpBtn = document.getElementById('jump');
  jumpBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    jumpBtn.setPointerCapture(e.pointerId);
    jumpBtn.classList.add('on');
    press('ArrowUp');
  });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    jumpBtn.addEventListener(ev, () => { jumpBtn.classList.remove('on'); release('ArrowUp'); });
  }

  const modeBtn = document.getElementById('mode');
  const modeLabel = () => { modeBtn.textContent = classic ? 'New look' : '2005 look'; };
  // pointerup rather than click: blocking touchstart above stops phones sending clicks
  modeBtn.addEventListener('pointerup', () => { onKeyPress('g'); modeLabel(); });
  for (const el of [pad, jumpBtn, modeBtn]) el.addEventListener('contextmenu', (e) => e.preventDefault());

  // tapping the game itself works the menus
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * SIZE, y = (e.clientY - r.top) / r.height * SIZE;
    if (screen === 'splash') goMenu();
    else if (screen === 'info') onKeyPress('3');
    else if (screen === 'quit') screen = 'menu'; // there's no X to click on a phone
    else if (screen === 'menu') {
      const row = classic
        ? (x >= 10 && x <= 220 && y >= 96 && y < 196 ? Math.floor((y - 96) / 20) : -1)
        : (x >= 44 && x <= 260 && y >= 92 && y < 212 ? Math.floor((y - 92) / 24) : -1);
      if (row >= 0) onKeyPress(String(row + 1));
    } else if (screen === 'scores') {
      const tabs = classic ? (y >= 54 && y < 74) : (y >= 56 && y < 80 && x >= 28 && x < 276);
      if (tabs) onKeyPress(classic ? String(board.diff % 3 + 1) : String(1 + Math.min(2, Math.floor((x - 28) / 83))));
      else if (y >= 256 && y < 272) onKeyPress('n');
      else onKeyPress('5');
    }
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---- game state --------------------------------------------------------
  // screens: 'splash' | 'menu' | 'info' | 'play' | 'dying' | 'quit' | 'scores'
  let screen = 'splash';
  let screenTimer = 0;
  let difficulty = 1;
  let score = 0;
  let highScore = 0;
  let godMode = false;
  let usedGodModeThisRun = false;
  let fallCheck = 1;
  let nutcracker = null;
  let nextNutcrackerTick = 0;
  let ceilingBreachX = null;
  let lavaBreachX = null;
  const santaFlybys = [];
  let nextSantaTick = 0;

  let iX, iY, jumpVelocity, jumpSpeed;
  const iceXs = [], iceYs = [], iceVel = [];
  const iceRespawnTicks = [];
  // positions from the previous game step, and the blended ones that get drawn
  let prevX = 0, prevY = 0;
  const prevIce = [];
  const view = { x: 0, y: 0, ice: [] };

  function resetBall() {
    iX = 100; iY = FLOOR_Y; jumpVelocity = 0; jumpSpeed = 0;
    prevX = iX; prevY = iY;
  }
  function resetIce() {
    for (let i = 0; i < ICE_COUNT; i++) {
      iceXs[i] = 16 + i * 16;
      iceYs[i] = ICE_START_Y;
      iceVel[i] = 0;
      iceRespawnTicks[i] = 0;
    }
  }

  // ---- leaderboard -------------------------------------------------------
  // Scores go to a small Cloudflare Worker next to the game (api/ in the repo).
  // ?api=<url> points a local copy at a different server, e.g. `wrangler dev`.
  const DIFF_NAMES = ['', 'chilly', 'frosty', 'OH NOES'];
  const API = (() => {
    const q = new URLSearchParams(location.search).get('api');
    if (q) return q.endsWith('/') ? q : `${q}/`;
    return location.protocol.startsWith('http') ? new URL('api/', location.href).href : null;
  })();
  let playerName = store.get('watchout.name') || '';
  let ticksPlayed = 0;
  const board = { diff: 1, data: {}, status: {} }; // status per difficulty: 'loading' | 'ok' | 'error'
  let lastResult = null; // how the last game's score submission went, shown on the menu
  let pendingScore = null; // waiting for the player to type a name

  const cleanName = (raw) => String(raw ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/\s+/g, ' ').trim().slice(0, 12).trim();

  async function api(path, opts = {}) {
    const res = await fetch(API + path, { ...opts, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  function loadBoard(d) {
    if (!API) { board.status[d] = 'error'; return; }
    if (!board.data[d]) board.status[d] = 'loading'; // keep showing the old list while refreshing
    api(`scores?difficulty=${d}`)
      .then((j) => { board.data[d] = j.top; board.status[d] = 'ok'; })
      .catch(() => { if (!board.data[d]) board.status[d] = 'error'; });
  }

  function submitScore(p) {
    lastResult = { state: 'saving', score: p.score, diff: p.difficulty };
    api('scores', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: playerName, ...p }) })
      .then((j) => { lastResult = { state: 'saved', score: p.score, diff: p.difficulty, ...j }; loadBoard(p.difficulty); })
      .catch(() => { lastResult = { state: 'error', score: p.score, diff: p.difficulty }; });
  }

  // called once the death pause is over
  function gameOver() {
    if (usedGodModeThisRun) {
      lastResult = { state: 'unranked', score };
      return;
    }
    if (score <= 0 || !API) return;
    const p = { score, difficulty, durationMs: Math.round(ticksPlayed * GAME_TICK_MS) };
    if (playerName) submitScore(p);
    else { pendingScore = p; openNameBox(true); }
  }

  function openBoard() {
    screen = 'scores';
    board.diff = difficulty;
    loadBoard(board.diff);
  }

  const nameBox = document.getElementById('namebox');
  const nameInput = document.getElementById('nameinput');
  const nameTitle = document.getElementById('nametitle');
  let nameBoxOpen = false;
  function openNameBox(forScore) {
    nameTitle.textContent = forScore ? `You scored ${score}!` : 'Change your name';
    nameInput.value = playerName;
    nameBox.hidden = false;
    nameBoxOpen = true;
    held.clear(); tapped.clear();
    setTimeout(() => nameInput.focus(), 30);
  }
  function closeNameBox(save) {
    if (save) {
      const n = cleanName(nameInput.value);
      if (!n) { nameInput.focus(); return; }
      playerName = n;
      store.set('watchout.name', n);
    }
    nameBox.hidden = true;
    nameBoxOpen = false;
    nameInput.blur();
    canvas.focus();
    if (pendingScore) {
      if (save) submitScore(pendingScore);
      else lastResult = { state: 'unnamed', score: pendingScore.score };
      pendingScore = null;
    }
  }
  nameBox.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); closeNameBox(true); });
  document.getElementById('nameskip').addEventListener('click', () => closeNameBox(false));

  function resultLine() {
    const r = lastResult;
    if (!r) return score > 0 ? `The score in your last game was ${score}` : '';
    if (r.state === 'saving') return `Last game: ${r.score} - saving to the leaderboard...`;
    if (r.state === 'unranked') return `Last game: ${r.score} - unranked (God Mode)`;
    if (r.state === 'error') return `Last game: ${r.score} - couldn't reach the leaderboard`;
    if (r.state === 'unnamed') return `Last game: ${r.score} - add a name to join the leaderboard`;
    const where = `#${r.rank} on ${DIFF_NAMES[r.diff]}`;
    return r.newBest ? `New best: ${r.score}! You're ${where}` : `Last game: ${r.score} - your best (${r.best}) is ${where}`;
  }

  function goMenu() {
    screen = 'menu';
    nutcracker = null;
    ceilingBreachX = lavaBreachX = null;
    if (iY > FLOOR_Y) iY = prevY = FLOOR_Y;
    santaFlybys.length = 0;
    fx.revive();
  }

  function startRun() {
    score = 0;
    ticksPlayed = 0;
    usedGodModeThisRun = godMode;
    lastResult = null;
    tapped.clear();
    fallCheck = 1;
    nutcracker = null;
    ceilingBreachX = lavaBreachX = null;
    santaFlybys.length = 0;
    nextNutcrackerTick = Math.ceil(OH_NOES_FIRST_HAZARD_MS / GAME_TICK_MS);
    nextSantaTick = Math.ceil((OH_NOES_FIRST_HAZARD_MS + SANTA_FIRST_DELAY_MS) / GAME_TICK_MS);
    resetBall();
    resetIce();
    fx.revive();
    screen = 'play';
  }

  function toggleGodMode() {
    godMode = !godMode;
    if (godMode && screen === 'play') usedGodModeThisRun = true;
    fx.godGlow = godMode ? 1 : 0;
  }

  function onKeyPress(key) {
    if (key === 'g' || key === 'G') {
      classic = !classic;
      store.set('watchout.graphics', classic ? 'classic' : 'new');
      return;
    }
    if (screen === 'menu') {
      if (key === '1') startRun();
      else if (key === '2') difficulty = difficulty < 3 ? difficulty + 1 : 1;
      else if (key === '3') screen = 'info';
      else if (key === '4') screen = 'quit';
      else if (key === '5') openBoard();
    } else if (screen === 'scores') {
      if (key === '1' || key === '2' || key === '3') { board.diff = Number(key); loadBoard(board.diff); }
      else if (key === 'n' || key === 'N') openNameBox(false);
      else if (key === '5' || key === 'Escape' || key === 'Backspace') screen = 'menu';
    } else if (screen === 'info') {
      if (key === '3') screen = 'menu';
    } else if (screen === 'splash') {
      goMenu(); // let impatient players skip the logo
    }
  }

  function addScore(points) {
    score += points;
    fx.scored();
  }

  function endRun(hitX, hitY) {
    if (score > highScore) highScore = score;
    fx.death(hitX, hitY);
    screen = 'dying';
    screenTimer = DEATH_PAUSE_MS; // the original Pause(1000) before returning to the menu
  }

  function nutcrackerY(sinceDrop) {
    const progress = Math.max(0, Math.min(1, sinceDrop / NUTCRACKER_DROP_MS));
    return ICE_START_Y - NUTCRACKER_HEIGHT +
      NUTCRACKER_FALL_DISTANCE * Math.pow(progress, NUTCRACKER_FALL_EXPONENT);
  }

  function lerp(from, to, t) {
    return from + (to - from) * t;
  }

  function nutcrackerBottom(angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return Math.max(...NUTCRACKER_HITBOXES.map(({ left, right, bottom }) =>
      NUTCRACKER_PIVOT_Y + ((s < 0 ? left : right) - NUTCRACKER_PIVOT_X) * s + (bottom - NUTCRACKER_PIVOT_Y) * c));
  }

  function nutcrackerBounceY(bounce, elapsed) {
    return bounce.y - bounce.speed * elapsed + NUTCRACKER_BOUNCE_GRAVITY * elapsed ** 2 / 2;
  }

  function nutcrackerBounceAngle(bounce, elapsed) {
    return bounce.direction * Math.min(NUTCRACKER_FLAT_ANGLE, bounce.spin * elapsed);
  }

  function nutcrackerDescendingTime(bounce, y) {
    const gravity = NUTCRACKER_BOUNCE_GRAVITY;
    return (bounce.speed + Math.sqrt(bounce.speed ** 2 + 2 * gravity * (y - bounce.y))) / gravity;
  }

  function nutcrackerTouchdown(bounce) {
    let above = bounce.speed / NUTCRACKER_BOUNCE_GRAVITY;
    let below = nutcrackerDescendingTime(bounce, FLOOR_TOP);
    // On the way down, find when the rotating toy first meets the floor.
    for (let i = 0; i < 12; i++) {
      const elapsed = (above + below) / 2;
      const angle = nutcrackerBounceAngle(bounce, elapsed);
      if (nutcrackerBounceY(bounce, elapsed) + nutcrackerBottom(angle) >= FLOOR_TOP) below = elapsed;
      else above = elapsed;
    }
    return bounce.at + below * 1000;
  }

  function nutcrackerPose(strike, sinceDrop) {
    const bounce = strike.bounce;
    if (!bounce || sinceDrop < bounce.at) return { x: strike.x, y: nutcrackerY(sinceDrop), angle: 0 };
    const duration = bounce.floorAt - bounce.at;
    const airborneTime = Math.min(sinceDrop - bounce.at, duration);
    const elapsed = airborneTime / 1000;
    const angle = nutcrackerBounceAngle(bounce, elapsed);
    if (sinceDrop >= bounce.floorAt) {
      const tip = Math.min(1, (sinceDrop - bounce.floorAt) / NUTCRACKER_TIP_MS);
      const settledAngle = lerp(angle, bounce.direction * NUTCRACKER_FLAT_ANGLE, tip * tip * (3 - 2 * tip));
      return { x: bounce.landingX, y: FLOOR_TOP - nutcrackerBottom(settledAngle), angle: settledAngle };
    }
    const slide = airborneTime / duration;
    return {
      x: lerp(bounce.x, bounce.landingX, slide * (2 - slide)),
      y: nutcrackerBounceY(bounce, elapsed),
      angle,
    };
  }

  function bounceNutcracker(at, playerX, playerY) {
    const { x, y } = nutcrackerPose(nutcracker, at);
    // Leave room for the full length of the toy when it lies on its side.
    const sideClearance = NUTCRACKER_PIVOT_Y - NUTCRACKER_PIVOT_X;
    const minLandingX = NUTCRACKER_MIN_X + sideClearance;
    const maxLandingX = NUTCRACKER_MAX_X - sideClearance;
    let direction = playerX < x + NUTCRACKER_WIDTH / 2 ? 1 : -1;
    const room = direction > 0 ? maxLandingX - x : x - minLandingX;
    if (room < NUTCRACKER_BOUNCE_DISTANCE / 2) direction *= -1;
    const landingX = Math.max(minLandingX, Math.min(maxLandingX, x + direction * NUTCRACKER_BOUNCE_DISTANCE));
    const floorY = FLOOR_TOP - NUTCRACKER_HEIGHT;
    // A late hit can catch the toy with its boots below the floor. Lift it
    // clear before it comes down at the new location.
    const rise = Math.max(1, Math.min(NUTCRACKER_BOUNCE_RISE, y - ICE_START_Y), y - floorY + 12);
    const speed = Math.sqrt(2 * NUTCRACKER_BOUNCE_GRAVITY * rise);
    const bounce = { at, x, y, direction, speed, landingX, spin: NUTCRACKER_BOUNCE_SPIN };
    if (playerY >= FLOOR_Y) {
      // Time the quarter turn so a rebound off a grounded ball lands on its side.
      const sideY = FLOOR_TOP - nutcrackerBottom(NUTCRACKER_FLAT_ANGLE);
      bounce.spin = NUTCRACKER_FLAT_ANGLE / nutcrackerDescendingTime(bounce, sideY);
    }
    bounce.floorAt = nutcrackerTouchdown(bounce);
    nutcracker.bounce = bounce;
    fx.godGlow = 1;
  }

  // The fraction of a tick that a moving point spends between two edges.
  function overlapTimes(from, to, min, max) {
    const delta = to - from;
    if (delta === 0) return from > min && from < max ? [-Infinity, Infinity] : [Infinity, -Infinity];
    const a = (min - from) / delta;
    const b = (max - from) / delta;
    return [Math.min(a, b), Math.max(a, b)];
  }

  function sweepBoxTime(from, to, left, right, top, bottom) {
    const [enterX, exitX] = overlapTimes(from.x, to.x, left, right);
    const [enterY, exitY] = overlapTimes(from.y, to.y, top, bottom);
    const enter = Math.max(0, enterX, enterY);
    return enter < Math.min(1, exitX, exitY) ? enter : Infinity;
  }

  function nutcrackerLocalPoint(pose, x, y) {
    const dx = x - pose.x - NUTCRACKER_PIVOT_X;
    const dy = y - pose.y - NUTCRACKER_PIVOT_Y;
    const c = Math.cos(pose.angle);
    const s = Math.sin(pose.angle);
    return { x: NUTCRACKER_PIVOT_X + dx * c + dy * s, y: NUTCRACKER_PIVOT_Y + dy * c - dx * s };
  }

  function interpolateNutcrackerPose(motion, t) {
    return {
      x: lerp(motion.from.x, motion.to.x, t),
      y: lerp(motion.from.y, motion.to.y, t),
      angle: lerp(motion.from.angle, motion.to.angle, t),
    };
  }

  function nutcrackerContact(from, to, shape, angle) {
    return Math.min(...NUTCRACKER_HITBOXES.map(box => shapeBoxContact(from, to, shape, angle, box)));
  }

  function shatterIcicles(motion, sinceDrop) {
    for (let i = 0; i < ICE_COUNT; i++) {
      if (iceYs[i] < 0) continue;
      const dy = iceYs[i] - prevIce[i];
      const landingY = icicleLandingY(i);
      const landsAt = iceYs[i] >= landingY && dy > 0 ? (landingY - prevIce[i]) / dy : 1;
      const end = Math.min(motion.end, landsAt);
      if (end <= motion.start) continue;
      const travel = (end - motion.start) / (motion.end - motion.start);
      const endPose = interpolateNutcrackerPose(motion, travel);
      const x = iceXs[i] + ICE_HITBOX.halfWidth;
      const y = prevIce[i] + ICE_HITBOX.halfHeight;
      const from = nutcrackerLocalPoint(motion.from, x, y + dy * motion.start);
      const to = nutcrackerLocalPoint(endPose, x, y + dy * end);
      const contact = nutcrackerContact(from, to, ICE_HITBOX, -(motion.from.angle + endPose.angle) / 2);
      if (!Number.isFinite(contact)) continue;

      const fraction = lerp(motion.start, end, contact);
      nutcracker.bursts.push({
        x,
        y: y + dy * fraction,
        at: sinceDrop - GAME_TICK_MS * (1 - fraction),
      });
      iceVel[i] = 0;
      iceYs[i] = ICE_SHATTERED_Y;
      addScore(ICE_POINTS);
    }
  }

  function overlapsBreach(x, width, breachX) {
    return breachX !== null && x < breachX + NUTCRACKER_WIDTH && x + width > breachX;
  }

  function fitsInLavaGap(x, width = BALL_SIZE) {
    return lavaBreachX !== null && x >= lavaBreachX && x + width <= lavaBreachX + NUTCRACKER_WIDTH;
  }

  function hasIcicleAnchor(i) {
    return !overlapsBreach(iceXs[i], ICE_WIDTH, ceilingBreachX);
  }

  function icicleLandingY(i) {
    return overlapsBreach(iceXs[i], ICE_WIDTH, lavaBreachX) ? ICE_RESET_Y + LAVA_TOP - FLOOR_TOP : ICE_RESET_Y;
  }

  function restoreShatteredIcicles() {
    for (let i = 0; i < ICE_COUNT; i++) {
      if (iceYs[i] !== ICE_SHATTERED_Y || iceRespawnTicks[i] > 0 || !hasIcicleAnchor(i)) continue;
      iceYs[i] = prevIce[i] = ICE_START_Y;
    }
  }

  function hazardIntervalTicks() {
    const interval = OH_NOES_HAZARD_INTERVAL_MS + Math.random() * OH_NOES_HAZARD_JITTER_MS;
    return Math.ceil(interval / GAME_TICK_MS);
  }

  function hazardAge(startTick, blend = 1) {
    // Like the ball, interpolate during play and use the final game tick on death.
    return (ticksPlayed - startTick + blend - 1) * GAME_TICK_MS;
  }

  function nutcrackerMotion(sinceDrop, start, end) {
    const poseAt = fraction => nutcrackerPose(nutcracker, sinceDrop - GAME_TICK_MS * (1 - fraction));
    return { start, end, from: poseAt(start), to: poseAt(end) };
  }

  function shatterAlongMotion(motion, sinceDrop) {
    shatterIcicles(motion, sinceDrop);
    for (const flyby of santaFlybys) shatterGifts(flyby, motion, sinceDrop);
  }

  function stepNutcrackerMotion(sinceDrop, start, end) {
    const motion = nutcrackerMotion(sinceDrop, start, end);
    const { halfWidth: w, halfHeight: h } = BALL_HITBOX;
    const from = nutcrackerLocalPoint(motion.from, lerp(prevX, iX, start) + w, lerp(prevY, iY, start) + h);
    const to = nutcrackerLocalPoint(motion.to, lerp(prevX, iX, end) + w, lerp(prevY, iY, end) + h);
    const angle = -(motion.from.angle + motion.to.angle) / 2;
    const contact = godMode && nutcracker.bounce ? Infinity : nutcrackerContact(from, to, BALL_HITBOX, angle);
    if (godMode && !nutcracker.bounce && Number.isFinite(contact)) {
      // Sweep hazards on each side of the bounce so the reversal has no gap.
      const fraction = lerp(start, end, contact);
      if (fraction > start) shatterAlongMotion(nutcrackerMotion(sinceDrop, start, fraction), sinceDrop);
      bounceNutcracker(sinceDrop - GAME_TICK_MS * (1 - fraction),
        lerp(prevX, iX, fraction) + BALL_SIZE / 2, lerp(prevY, iY, fraction));
      shatterAlongMotion(nutcrackerMotion(sinceDrop, fraction, 1), sinceDrop);
      return false;
    }
    shatterAlongMotion(motion, sinceDrop);
    return !godMode && Number.isFinite(contact);
  }

  function stepNutcracker() {
    if (ticksPlayed === nextNutcrackerTick) {
      // Lock onto the player's lane at the start of the warning. Snap it to the wall tiles.
      const tileSize = 16;
      const target = iX + (BALL_SIZE - NUTCRACKER_WIDTH) / 2;
      const snapped = Math.round(target / tileSize) * tileSize;
      const x = Math.max(NUTCRACKER_MIN_X, Math.min(NUTCRACKER_MAX_X, snapped));
      nutcracker = { x, startTick: ticksPlayed, bursts: [] };
      nextNutcrackerTick += hazardIntervalTicks();
    }
    if (!nutcracker) return false;

    const age = hazardAge(nutcracker.startTick);
    const sinceDrop = age - NUTCRACKER_WARNING_MS;
    const previous = sinceDrop - GAME_TICK_MS;
    if (sinceDrop >= 0 && previous < 0) ceilingBreachX = nutcracker.x;
    const top = nutcrackerY(sinceDrop);
    if (top >= ICE_START_Y) ceilingBreachX = null;
    let endsAt = nutcracker.bounce?.floorAt ?? NUTCRACKER_DROP_MS;
    const aftermath = nutcracker.bounce ? NUTCRACKER_TIP_MS + NUTCRACKER_REST_MS + NUTCRACKER_FADE_MS : SHATTER_DEBRIS_MS;
    if (sinceDrop >= endsAt + aftermath + GAME_TICK_MS) {
      nutcracker = null;
      return false;
    }
    const start = Math.max(0, 1 - sinceDrop / GAME_TICK_MS);
    const end = Math.min(1, 1 + (endsAt - sinceDrop) / GAME_TICK_MS);
    const hit = start < end && stepNutcrackerMotion(sinceDrop, start, end);
    const floorHit = NUTCRACKER_FLOOR_HIT_MS;
    if (sinceDrop >= floorHit && previous < floorHit && (nutcracker.bounce?.at ?? Infinity) > floorHit) {
      // Only a strike that reaches the floor replaces the existing lava pit.
      lavaBreachX = nutcracker.x;
      if (iY > FLOOR_Y && !fitsInLavaGap(iX)) {
        iY = prevY = FLOOR_Y;
        jumpVelocity = jumpSpeed = 0;
      }
    }
    endsAt = nutcracker.bounce?.floorAt ?? NUTCRACKER_DROP_MS;
    // Give fresh icicles room to grow until the toy clears their tips.
    const tipY = ICE_START_Y + ICE_HEIGHT;
    const clearedIcicles = !nutcracker.bounce && top >= tipY && nutcrackerY(previous) < tipY;
    const finishedFall = sinceDrop >= endsAt && previous < endsAt;
    if (clearedIcicles || finishedFall) restoreShatteredIcicles();
    if (!hit && finishedFall) {
      addScore(NUTCRACKER_CLEAR_POINTS);
    }
    return hit;
  }

  function shapeBoxContact(from, to, shape, angle, { left, right, top, bottom }) {
    const { halfWidth: w, halfHeight: h } = shape;
    if (shape.round) return sweepCircleAgainstBox(from, to, left, right, top, bottom, w);
    if (angle === 0) return sweepBoxTime(from, to, left - w, right + w, top - h, bottom + h);

    // Project both boxes onto their four edge normals. Use the midpoint angle
    // because the relative orientation changes only slightly within a tick.
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const cx = (left + right) / 2;
    const cy = (top + bottom) / 2;
    let enter = 0;
    let exit = 1;
    for (const [x, y] of [[1, 0], [0, 1], [c, s], [-s, c]]) {
      const toyExtent = Math.abs(x) * (right - left) / 2 + Math.abs(y) * (bottom - top) / 2;
      const shapeExtent = Math.abs(x * c + y * s) * w + Math.abs(y * c - x * s) * h;
      const extent = toyExtent + shapeExtent;
      const [start, end] = overlapTimes((from.x - cx) * x + (from.y - cy) * y,
        (to.x - cx) * x + (to.y - cy) * y, -extent, extent);
      enter = Math.max(enter, start);
      exit = Math.min(exit, end);
    }
    return enter < exit ? enter : Infinity;
  }

  function shatterGifts(flyby, motion, sinceDrop) {
    const step = GAME_TICK_MS / 1000;
    const age = hazardAge(flyby.startTick) / 1000;
    const previousAge = age - step;
    const start = previousAge + step * motion.start;
    const end = previousAge + step * motion.end;
    for (const gift of flyby.gifts) {
      if (gift.landing || gift.shatteredAt !== undefined) continue;
      const fromAge = Math.max(gift.release, start);
      const toAge = Math.min(giftLandingAge(gift, flyby.direction), end);
      if (fromAge >= toAge) continue;

      const from = giftPosition(gift, fromAge, flyby.direction);
      const to = giftPosition(gift, toAge, flyby.direction);
      const fromPose = interpolateNutcrackerPose(motion, (fromAge - start) / (end - start));
      const toPose = interpolateNutcrackerPose(motion, (toAge - start) / (end - start));
      const angle = (from.angle + to.angle - fromPose.angle - toPose.angle) / 2;
      const contact = nutcrackerContact(nutcrackerLocalPoint(fromPose, from.x, from.y),
        nutcrackerLocalPoint(toPose, to.x, to.y), gift, angle);
      if (!Number.isFinite(contact)) continue;

      const time = fromAge + (toAge - fromAge) * contact;
      const burst = shatterGift(gift, flyby.direction, time);
      nutcracker.bursts.push({ ...burst, at: sinceDrop - (age - time) * 1000 });
    }
  }

  function santaX(age) {
    return SANTA_START_X + SANTA_SPEED * age;
  }

  function santaY(age) {
    return 70 + 3.5 * Math.sin(age * 2.1);
  }

  function giftY(gift, flight) {
    const displacement = flight <= gift.timeToCap
      ? gift.launchSpeed * flight + GIFT_GRAVITY * flight ** 2 / 2
      : gift.travelToCap + GIFT_MAX_FALL_SPEED * (flight - gift.timeToCap);
    return gift.startY + displacement;
  }

  function giftAngle(gift, flight) {
    return gift.spin * flight - 0.15;
  }

  function makeSantaGift(toss) {
    const shape = GIFT_SHAPES[Math.floor(Math.random() * GIFT_SHAPES.length)];
    const startY = santaY(toss.release) - 18;
    const launchSpeed = -Math.sqrt(2 * GIFT_GRAVITY * (startY - GIFT_APEX_Y));
    const timeToCap = (GIFT_MAX_FALL_SPEED - launchSpeed) / GIFT_GRAVITY;
    const travelToCap = launchSpeed * timeToCap + GIFT_GRAVITY * timeToCap ** 2 / 2;
    const gift = { ...toss, ...shape, startX: santaX(toss.release) + 25, startY, launchSpeed, timeToCap, travelToCap };
    gift.floorAt = giftImpactAge(gift, FLOOR_TOP);
    gift.lavaAt = giftImpactAge(gift, LAVA_TOP);
    return gift;
  }

  function giftImpactAge(gift, surfaceY) {
    // Find when the rotating wrap first touches the surface. Near the floor its
    // descent is faster than the movement of any corner caused by rotation.
    let above = gift.timeToCap;
    let below = above + (surfaceY - gift.startY - gift.travelToCap) / GIFT_MAX_FALL_SPEED;
    for (let i = 0; i < 12; i++) {
      const flight = (above + below) / 2;
      const angle = giftAngle(gift, flight);
      const depth = gift.round ? gift.halfHeight :
        Math.abs(Math.sin(angle)) * gift.halfWidth + Math.abs(Math.cos(angle)) * gift.halfHeight;
      if (giftY(gift, flight) + depth >= surfaceY) below = flight;
      else above = flight;
    }
    return gift.release + below;
  }

  function giftPosition(gift, age, direction) {
    const flight = age - gift.release;
    const x = gift.startX + 53 * (1 - Math.exp(-flight * 1.65));
    return { x: direction === 1 ? x : SIZE - x, y: giftY(gift, flight), angle: direction * giftAngle(gift, flight) };
  }

  function giftLandingAge(gift, direction) {
    if (lavaBreachX === null) return gift.floorAt;
    const { x, angle } = giftPosition(gift, gift.floorAt, direction);
    const halfWidth = gift.round ? gift.halfWidth :
      Math.abs(Math.cos(angle)) * gift.halfWidth + Math.abs(Math.sin(angle)) * gift.halfHeight;
    return fitsInLavaGap(x - halfWidth, 2 * halfWidth) ? gift.lavaAt : gift.floorAt;
  }

  function shatterGift(gift, direction, time) {
    gift.shatteredAt = time;
    const { x, y } = giftPosition(gift, time, direction);
    return { x, y, gift };
  }

  function ballCenterInGift(gift, age, direction, blend) {
    const position = giftPosition(gift, age, direction);
    const dx = prevX + (iX - prevX) * blend + BALL_SIZE / 2 - position.x;
    const dy = prevY + (iY - prevY) * blend + BALL_SIZE / 2 - position.y;
    const cos = Math.cos(position.angle);
    const sin = Math.sin(position.angle);
    return { x: cos * dx + sin * dy, y: cos * dy - sin * dx };
  }

  function sweepCircleTime(from, to, cx, cy, radius) {
    const x = from.x - cx;
    const y = from.y - cy;
    const c = x * x + y * y - radius * radius;
    if (c < 0) return 0;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const a = dx * dx + dy * dy;
    const b = x * dx + y * dy;
    const discriminant = b * b - a * c;
    if (a === 0 || discriminant <= 0) return Infinity;
    const root = Math.sqrt(discriminant);
    const enter = (-b - root) / a;
    const exit = (-b + root) / a;
    return enter < 1 && exit > 0 ? Math.max(0, enter) : Infinity;
  }

  function sweepCircleAgainstBox(from, to, left, right, top, bottom, radius) {
    // Expanding a box by a circle's radius gives two strips and round corners.
    let contact = Math.min(
      sweepBoxTime(from, to, left - radius, right + radius, top, bottom),
      sweepBoxTime(from, to, left, right, top - radius, bottom + radius),
    );
    for (const x of [left, right]) {
      for (const y of [top, bottom]) contact = Math.min(contact, sweepCircleTime(from, to, x, y, radius));
    }
    return contact;
  }

  function giftBallContactTime(gift, age, direction, landingAge) {
    const step = GAME_TICK_MS / 1000;
    const previousAge = age - step;
    const from = Math.max(previousAge, gift.release);
    const to = Math.min(age, landingAge);
    if (from >= to) return Infinity;

    // Sweep the ball in the gift's rotating frame, only while it is airborne.
    const start = ballCenterInGift(gift, from, direction, (from - previousAge) / step);
    const end = ballCenterInGift(gift, to, direction, (to - previousAge) / step);
    const { halfWidth: w, halfHeight: h } = gift;
    const radius = BALL_SIZE / 2;
    const contact = gift.round ? sweepCircleTime(start, end, 0, 0, w + radius) :
      sweepCircleAgainstBox(start, end, -w, w, -h, h, radius);
    return Number.isFinite(contact) ? from + (to - from) * contact : Infinity;
  }

  function stepSanta() {
    if (ticksPlayed === nextSantaTick) {
      const direction = Math.random() < 0.5 ? 1 : -1;
      const gifts = SANTA_TOSSES.map(makeSantaGift);
      const endsAt = Math.max(SANTA_EXIT_SECONDS, ...gifts.map(gift => gift.lavaAt + GIFT_BURST_SECONDS));
      santaFlybys.push({ startTick: ticksPlayed, direction, gifts, endsAt });
      nextSantaTick += hazardIntervalTicks();
    }
    let hit = false;
    // A late toss can still be airborne when the next flyby begins.
    for (let i = santaFlybys.length - 1; i >= 0; i--) {
      const flyby = santaFlybys[i];
      const elapsed = hazardAge(flyby.startTick);
      const age = elapsed / 1000;
      if (age >= flyby.endsAt + GAME_TICK_MS / 1000) {
        santaFlybys.splice(i, 1);
        continue;
      }
      const previousAge = (elapsed - GAME_TICK_MS) / 1000;
      for (const gift of flyby.gifts) {
        if (gift.landing || gift.shatteredAt !== undefined) continue;
        const landingAge = giftLandingAge(gift, flyby.direction);
        const contact = giftBallContactTime(gift, age, flyby.direction, landingAge);
        if (Number.isFinite(contact)) {
          if (godMode) fx.shatterOnPlayer(shatterGift(gift, flyby.direction, contact));
          else hit = true;
        } else if (age >= landingAge) {
          // The floor can close under a gift that has already fallen below the ledge.
          gift.landing = { age: Math.max(previousAge, landingAge), y: landingAge === gift.lavaAt ? LAVA_TOP : FLOOR_TOP };
          addScore(GIFT_LANDING_POINTS);
        }
      }
    }
    if (hit) endRun(iX + BALL_SIZE / 2, iY + BALL_SIZE / 2);
  }

  // One pass of the original do { ... } while (menuChoice == 1) loop.
  function stepGame() {
    ticksPlayed++;
    prevX = iX; prevY = iY;
    for (let i = 0; i < ICE_COUNT; i++) prevIce[i] = iceYs[i];
    const wasAirborne = jumpSpeed !== 0 || jumpVelocity !== 0;

    // up: start a jump only when resting
    if (down('ArrowUp') && jumpVelocity === 0 && jumpSpeed === 0) {
      jumpVelocity = BALL_GRAVITY;
      jumpSpeed = 10;
      fx.jump();
    }
    // left / right (ignored when both are held)
    const r = down('ArrowRight'), l = down('ArrowLeft');
    if (r && !l && iX + 8 < 269) { iX += 8; fx.roll(1); }
    if (l && !r && iX - 8 > 16) { iX -= 8; fx.roll(-1); }

    // Apply gravity when the ball rolls off a ledge as well as when it jumps.
    if (fitsInLavaGap(iX) && iY < LAVA_Y) jumpVelocity = BALL_GRAVITY;
    iY -= jumpSpeed;
    jumpSpeed -= jumpVelocity;
    // Below the lip, the sides of the pit block rolling. Jumping clears them.
    if (iY > FLOOR_Y && prevY > FLOOR_Y && fitsInLavaGap(prevX)) {
      iX = Math.max(lavaBreachX, Math.min(lavaBreachX + NUTCRACKER_WIDTH - BALL_SIZE, iX));
    }
    const overLava = fitsInLavaGap(iX);
    const groundY = overLava ? LAVA_Y : FLOOR_Y;
    if (iY >= groundY) {
      iY = groundY; jumpVelocity = 0; jumpSpeed = 0;
      if (wasAirborne && !overLava) fx.land();
    }

    // icicles fall (positions were ints in the original, so the add truncates)
    const accel = difficulty === 3 ? 0.3 : 0.2;
    for (let i = 0; i < ICE_COUNT; i++) {
      if (iceRespawnTicks[i] > 0 && ticksPlayed >= iceRespawnTicks[i]) {
        iceYs[i] = prevIce[i] = hasIcicleAnchor(i) ? ICE_START_Y : ICE_SHATTERED_Y;
        iceRespawnTicks[i] = 0;
      }
      iceYs[i] = Math.trunc(iceYs[i] + iceVel[i]);
      if (iceVel[i] > 0) iceVel[i] += accel;
    }

    const hitByNutcracker = difficulty === 3 && stepNutcracker();

    // drop a random icicle and recycle the ones that hit the floor or lava
    // (easy mode only does this every third pass)
    let doDrop = true;
    if (difficulty === 1) {
      if (fallCheck === 3) fallCheck = 1; else { fallCheck++; doDrop = false; }
    }
    if (doDrop) {
      const toFall = Math.floor(Math.random() * ICE_COUNT);
      if (iceYs[toFall] >= 0 && iceVel[toFall] === 0 && hasIcicleAnchor(toFall)) { iceVel[toFall] += accel; fx.iceDrop(toFall); }
      for (let i = 0; i < ICE_COUNT; i++) {
        const landingY = icicleLandingY(i);
        if (iceYs[i] >= landingY) {
          fx.iceLanded(i, FLOOR_TOP + landingY - ICE_RESET_Y);
          iceVel[i] = 0;
          iceYs[i] = hasIcicleAnchor(i) ? ICE_START_Y : ICE_SHATTERED_Y;
          addScore(ICE_POINTS);
        }
      }
    }

    // collision, using the original hitbox numbers
    for (let i = 0; i < ICE_COUNT; i++) {
      const dx = iX - iceXs[i], dy = iY - iceYs[i];
      const hitX = dx > 0 ? dx <= 8 : dx >= -19;
      if (!hitX || dy > 18 || dy < -19) continue;
      const x = iceXs[i] + ICE_WIDTH / 2;
      const y = Math.max(iceYs[i] + ICE_HEIGHT / 2, 20);
      iceVel[i] = 0;
      iceYs[i] = ICE_SHATTERED_Y;
      if (godMode) {
        iceRespawnTicks[i] = ticksPlayed + Math.ceil(SHATTER_DEBRIS_MS / GAME_TICK_MS);
        fx.shatterOnPlayer({ x, y });
      } else {
        endRun(x, y);
        return;
      }
    }
    if (!godMode && iY >= LAVA_Y && fitsInLavaGap(iX)) {
      endRun(iX + BALL_SIZE / 2, LAVA_TOP);
    } else if (hitByNutcracker) endRun(iX + BALL_SIZE / 2, iY + BALL_SIZE / 2);
    else if (difficulty === 3) stepSanta();
  }

  // =========================================================================
  // Effects state, updated for both graphics modes.
  // =========================================================================
  const rand = Math.random;
  function seeded(seed) { // mulberry32, so the cave and icicle shapes are the same every load
    return () => {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const fx = {
    parts: [],
    playerBursts: [],
    snow: [],
    shake: 0,
    flash: 0,
    godGlow: 0,
    dead: false,
    deathT: 0,
    squash: 0, squashV: 0,
    pupil: { x: 0, y: 0, vx: 0, vy: 0 },
    lookAt: { x: 0, y: -1 },
    wander: 0,
    worried: 0,
    scoreBump: 0,
    tilt: 0,

    revive() {
      this.dead = false;
      this.deathT = 0;
      this.parts.length = 0;
      this.playerBursts.length = 0;
      this.shake = 0;
      this.flash = 0;
    },
    jump() { this.squashV -= 0.35; this.pupil.vy += 1.2; },
    land() {
      this.squashV += 0.45; this.pupil.vy += 1.5;
      for (let k = 0; k < 6; k++) this.puff(iX + 9.5 + (rand() - 0.5) * 16, FLOOR_TOP - 1, 0.6, (rand() - 0.5) * 1.2, -rand() * 0.6);
    },
    roll(dir) { this.tilt += dir * 0.8; },
    scored() { this.scoreBump = 1; },
    shatterOnPlayer(burst) { this.playerBursts.push({ ...burst, age: 0 }); },
    iceDrop(i) {
      for (let k = 0; k < 3; k++) this.puff(iceXs[i] + 4 + (rand() - 0.5) * 6, 18, 0.5, (rand() - 0.5) * 0.4, rand() * 0.3);
    },
    iceLanded(i, surfaceY) {
      const x = iceXs[i] + 4;
      if (surfaceY === FLOOR_TOP) {
        for (let k = 0; k < 6; k++) this.shard(x, surfaceY - 2, (rand() - 0.5) * 3, -1 - rand() * 2.5, 0.6 + rand() * 1.2);
      }
      for (let k = 0; k < 2; k++) this.puff(x + (rand() - 0.5) * 6, surfaceY - 2, 0.8, (rand() - 0.5) * 0.6, -0.3);
    },
    death(x, y) {
      this.dead = true;
      this.deathT = 0;
      if (touch && navigator.vibrate) navigator.vibrate(120);
      this.shake = 7;
      this.flash = 1;
      for (let k = 0; k < 22; k++) {
        const a = rand() * Math.PI * 2, s = 1 + rand() * 4;
        this.shard(x, y, Math.cos(a) * s, Math.sin(a) * s - 1.5, 0.8 + rand() * 2);
      }
      for (let k = 0; k < 8; k++) this.puff(x + (rand() - 0.5) * 10, y + (rand() - 0.5) * 10, 1.4, (rand() - 0.5) * 1.5, (rand() - 0.5) * 1.5);
      this.pupil.vx += (rand() - 0.5) * 6; this.pupil.vy += (rand() - 0.5) * 6;
    },
    shard(x, y, vx, vy, size) {
      this.parts.push({ type: 'shard', x, y, vx, vy, size, rot: rand() * 6.3, vr: (rand() - 0.5) * 0.5, life: 0, max: 50 + rand() * 40 });
    },
    puff(x, y, size, vx, vy) {
      this.parts.push({ type: 'puff', x, y, vx, vy, size, life: 0, max: 25 + rand() * 20 });
    },

    tick() {
      for (let i = this.playerBursts.length - 1; i >= 0; i--) {
        const burst = this.playerBursts[i];
        burst.age += FX_TICK_MS;
        if (burst.age >= SHATTER_DEBRIS_MS) this.playerBursts.splice(i, 1);
      }
      // squash & stretch spring
      this.squashV += -this.squash * 0.3;
      this.squashV *= 0.72;
      this.squash += this.squashV;
      this.shake *= 0.86;
      this.flash *= 0.85;
      this.godGlow *= 0.88;
      this.scoreBump *= 0.85;
      this.tilt *= 0.9;
      if (this.dead) this.deathT++;

      // where are the googly eyes looking?
      const cx = iX + 9.5, cy = iY + 9.5;
      let target = null, best = Infinity;
      this.worried = Math.max(0, this.worried - 0.05);
      if (screen === 'play' || screen === 'dying') {
        for (let i = 0; i < ICE_COUNT; i++) {
          if (iceVel[i] <= 0) continue;
          const ix = iceXs[i] + 4, iy = iceYs[i] + 8;
          if (iy > cy + 10) continue;
          const d = Math.hypot(ix - cx, iy - cy);
          if (d < best) { best = d; target = [ix - cx, iy - cy]; }
          if (Math.abs(ix - cx) < 22) this.worried = 1;
        }
      }
      if (!target) {
        // idle: look around the room a bit
        this.wander += 0.02;
        const a = Math.sin(this.wander * 1.3) * 1.2 - Math.PI / 2 + Math.sin(this.wander * 0.37) * 0.8;
        target = [Math.cos(a), Math.sin(a)];
      }
      const len = Math.hypot(target[0], target[1]) || 1;
      const p = this.pupil, maxR = 1.45;
      const tx = (target[0] / len) * maxR, ty = (target[1] / len) * maxR;
      p.vx += (tx - p.x) * 0.22; p.vy += (ty - p.y) * 0.22;
      p.vx *= 0.68; p.vy *= 0.68;
      p.x += p.vx; p.y += p.vy;
      const pr = Math.hypot(p.x, p.y);
      if (pr > maxR) { p.x *= maxR / pr; p.y *= maxR / pr; }

      // particles
      for (const q of this.parts) {
        const belowLedge = q.y > FLOOR_TOP;
        q.life++;
        q.x += q.vx; q.y += q.vy;
        if (q.type === 'shard') {
          q.vy += 0.16; q.rot += q.vr;
          const aboveLava = overlapsBreach(q.x, 0, lavaBreachX);
          if (aboveLava ? q.y >= LAVA_TOP : belowLedge) q.life = q.max;
          else if (!aboveLava && q.y > FLOOR_TOP - 1) {
            q.y = FLOOR_TOP - 1; q.vy *= -0.35; q.vx *= 0.7; q.vr *= 0.6;
          }
          if (q.x < 17 || q.x > 287) q.vx *= -0.6;
        } else {
          q.vx *= 0.94; q.vy *= 0.94; q.vy -= 0.01;
        }
      }
      this.parts = this.parts.filter((q) => q.life < q.max);

      // ambient snow
      for (const f of this.snow) {
        f.y += f.vy; f.ph += 0.02;
        if (f.y > FLOOR_TOP) { f.y = 18; f.x = 16 + rand() * 272; }
      }
    },
  };
  {
    const r = seeded(7);
    for (let k = 0; k < 55; k++) fx.snow.push({ x: 16 + r() * 272, y: 16 + r() * 272, vy: 0.12 + r() * 0.3, ph: r() * 6.3, s: 0.35 + r() * 0.8 });
  }

  // =========================================================================
  // The new look
  // =========================================================================
  const icicleShapes = [];
  {
    const r = seeded(2005);
    for (let i = 0; i < ICE_COUNT; i++) {
      const len = 15.5 + r() * 2.5;
      const tipX = 4 + (r() - 0.5) * 1.6;
      const left = [], right = [];
      const n = 7;
      for (let k = 0; k <= n; k++) {
        const t = k / n, y = t * len;
        const w = Math.pow(1 - t, 0.85) * 4;
        const cx = 4 + (tipX - 4) * t;
        const jl = k > 0 && k < n ? (r() - 0.5) * 1.1 : 0;
        const jr = k > 0 && k < n ? (r() - 0.5) * 1.1 : 0;
        left.push([cx - w + jl, y]);
        right.push([cx + w + jr, y]);
      }
      icicleShapes.push({ left, right, len, tipX, glint: r(), drip: r() });
    }
  }

  // Both looks share the same strike art and timing.
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const nutcrackerDebris = (() => {
    const r = seeded(24);
    const snow = Array.from({ length: 40 }, (_, i) => ({
      x: r() * NUTCRACKER_WIDTH,
      y: r() * 14,
      drift: (r() - 0.5) * 135,
      speed: 80 + r() * 175,
      size: 0.9 + r() * 2,
      delay: i < 26 ? 0 : 140 + r() * 510,
      life: 250 + r() * 330,
      powder: i % 4 === 0,
    }));
    const blocks = Array.from({ length: 14 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      return {
        x: 24 + side * (4 + r() * 17),
        vx: side * (95 + r() * 175),
        vy: 65 + r() * 185,
        size: 2.4 + r() * 5,
        spin: side * (7 + r() * 13),
      };
    });
    return { snow, blocks };
  })();

  function nutcrackerView(blend) {
    if (!nutcracker) return null;
    const age = hazardAge(nutcracker.startTick, blend);
    if (age < 0 || (screen === 'dying' && age < NUTCRACKER_WARNING_MS)) return null;
    const sinceDrop = age - NUTCRACKER_WARNING_MS;
    const deflected = sinceDrop >= (nutcracker.bounce?.at ?? Infinity);
    const sinceEnd = sinceDrop - (deflected ? nutcracker.bounce.floorAt : NUTCRACKER_DROP_MS);
    const dropping = sinceDrop >= 0 && sinceEnd < 0;
    const fade = (sinceEnd - NUTCRACKER_TIP_MS - NUTCRACKER_REST_MS) / NUTCRACKER_FADE_MS;
    return {
      x: nutcracker.x,
      pose: nutcrackerPose(nutcracker, sinceDrop),
      sinceDrop,
      sinceEnd,
      sinceFloorHit: deflected ? -Infinity : sinceDrop - NUTCRACKER_FLOOR_HIT_MS,
      deflected,
      dropping,
      opacity: deflected ? 1 - Math.max(0, Math.min(1, fade)) : Number(dropping),
      bursts: nutcracker.bursts,
    };
  }

  function drawNutcrackerToy({ x, y, angle }) {
    ctx.save();
    ctx.translate(x + NUTCRACKER_PIVOT_X, y + NUTCRACKER_PIVOT_Y);
    ctx.rotate(angle);
    ctx.translate(-NUTCRACKER_PIVOT_X, -NUTCRACKER_PIVOT_Y);
    if (classic) {
      ctx.drawImage(img.classicHazards, ...classicSpriteRegions.nutcracker, 0, 0, NUTCRACKER_WIDTH, NUTCRACKER_HEIGHT);
      ctx.restore();
      return;
    }
    const gold = '#f1c06c', red = '#bd3546', dark = '#1a2735';
    const block = (color, left, top, w, h) => {
      ctx.fillStyle = color;
      ctx.fillRect(left, top, w, h);
    };

    block(dark, 8, 0, 32, 26); // hat and its gold band
    block('#35485a', 11, 3, 7, 19);
    block(gold, 21, 8, 6, 6);
    block(gold, 6, 22, 36, 5);
    block('#e8b28e', 6, 27, 36, 29);
    block('#fff1d9', 6, 29, 5, 22);
    block('#fff1d9', 37, 29, 5, 22);
    for (const left of [14, 28]) {
      block('#fff1d9', left, 33, 6, 5);
      block(dark, left + 2, 33, 2, 5);
    }
    ctx.fillStyle = '#50302a'; // mustache
    ctx.beginPath();
    ctx.ellipse(24, 42, 10, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    block('#f4c39e', 22, 37, 4, 6);
    block('#73323b', 17, 45, 14, 11);
    block('#fff1d9', 19, 46, 10, 4);
    block('#886454', 23, 46, 1, 4);

    block(red, 7, 55, 34, 36); // coat and epaulettes
    block('#e65762', 10, 57, 7, 27);
    for (const left of [0, 41]) {
      block(red, left, 57, 7, 31);
      block(gold, left, 57, 7, 4);
      block(gold, left, 83, 7, 5);
    }
    for (const top of [63, 70, 77]) block(gold, 19, top, 10, 2);
    block(dark, 7, 85, 34, 7);
    block(gold, 21, 86, 6, 5);
    for (const left of [10, 25]) {
      block('#3f5f70', left + 1, 92, 11, 24);
      block(dark, left, 110, 13, NUTCRACKER_HEIGHT - 110);
      block(gold, left + 1, 110, 11, 2);
    }
    ctx.restore();
  }

  function drawNutcrackerCracks(x, age) {
    ctx.beginPath();
    ctx.moveTo(x, 7); ctx.lineTo(x + 8, 10); ctx.lineTo(x + 12, 6);
    ctx.lineTo(x + 18, 12); ctx.lineTo(x + 24, 8); ctx.lineTo(x + 31, 11);
    ctx.lineTo(x + 38, 5); ctx.lineTo(x + 43, 10); ctx.lineTo(x + NUTCRACKER_WIDTH, 8);
    ctx.moveTo(x + 8, 10); ctx.lineTo(x + 10, 13); ctx.lineTo(x + 6, 16);
    ctx.moveTo(x + 18, 12); ctx.lineTo(x + 21, 14); ctx.lineTo(x + 20, 16);
    ctx.moveTo(x + 24, 8); ctx.lineTo(x + 21, 4); ctx.lineTo(x + 23, 0);
    ctx.moveTo(x + 31, 11); ctx.lineTo(x + 34, 13); ctx.lineTo(x + 32, 16);
    ctx.moveTo(x + 38, 5); ctx.lineTo(x + 40, 2); ctx.lineTo(x + 39, 0);
    const widening = age / NUTCRACKER_WARNING_MS;
    ctx.lineJoin = 'bevel';
    ctx.strokeStyle = '#dbf6ff';
    ctx.lineWidth = 3.4 + widening;
    ctx.stroke();
    ctx.strokeStyle = '#143041';
    ctx.lineWidth = 1.8 + widening;
    ctx.stroke();
  }

  function drawClassicNutcrackerWarning(x) {
    const right = x + NUTCRACKER_WIDTH;
    ctx.fillStyle = '#6adbe8';
    ctx.fillRect(x, ICE_START_Y, 1, FLOOR_TOP - ICE_START_Y);
    ctx.fillRect(right - 1, ICE_START_Y, 1, FLOOR_TOP - ICE_START_Y);
    ctx.fillStyle = '#008eaa';
    ctx.fillRect(x, ICE_START_Y, NUTCRACKER_WIDTH, 2);
    ctx.fillRect(x, FLOOR_TOP - 2, NUTCRACKER_WIDTH, 2);
    for (let tile = 0; tile < NUTCRACKER_WIDTH; tile += 16) {
      const tx = x + tile;
      for (const [left, top, width, height] of [[3, 1, 2, 4], [4, 5, 3, 2], [6, 7, 4, 2], [8, 9, 2, 4], [9, 13, 3, 3], [10, 6, 3, 2]]) {
        ctx.fillStyle = '#c2faff';
        ctx.fillRect(tx + left + 1, top, width, height);
        ctx.fillStyle = '#242236';
        ctx.fillRect(tx + left, top, width, height);
      }
    }
  }

  function drawNutcrackerSnow(x, y, age, direction, impact) {
    for (const flake of nutcrackerDebris.snow) {
      const elapsed = impact ? age : age - flake.delay;
      if (elapsed < 0 || elapsed >= flake.life) continue;
      const t = elapsed / 1000;
      const fade = 1 - elapsed / flake.life;
      const dx = flake.drift * t * (impact ? 2 : 1);
      const dy = direction * (flake.y + flake.speed * t) + 210 * t * t;
      const size = flake.powder ? flake.size * (2.6 + t * 14) : flake.size;
      ctx.globalAlpha = fade * (flake.powder ? 0.23 : 0.9);
      ctx.fillStyle = '#effaff';
      ctx.beginPath();
      ctx.arc(x + flake.x + dx, y + dy, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawNutcrackerImpact(x, y, age, direction, colors) {
    if (age < 0 || age >= SHATTER_DEBRIS_MS) return;
    const t = age / 1000;
    drawNutcrackerSnow(x, y, age, direction, true);
    ctx.globalAlpha = Math.min(1, (SHATTER_DEBRIS_MS - age) / 160);
    for (const [i, block] of nutcrackerDebris.blocks.entries()) {
      const s = block.size;
      ctx.save();
      ctx.translate(x + block.x + block.vx * t, y + direction * block.vy * t + 390 * t * t);
      ctx.rotate(block.spin * (t + 0.045));
      ctx.fillStyle = colors?.dark ?? '#497186';
      ctx.beginPath();
      ctx.moveTo(-s, -s * 0.25); ctx.lineTo(-s * 0.35, -s);
      ctx.lineTo(s, -s * 0.6); ctx.lineTo(s * 0.72, s);
      ctx.lineTo(-s * 0.5, s * 0.7); ctx.fill();
      ctx.fillStyle = (i % 3 === 0 ? colors?.ribbon : undefined) ??
        colors?.light ?? '#a8d8ef';
      ctx.beginPath();
      ctx.moveTo(-s, -s * 0.25); ctx.lineTo(-s * 0.35, -s);
      ctx.lineTo(s, -s * 0.6); ctx.lineTo(s * 0.12, 0); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawShatterBurst(burst, age) {
    if (age < 0 || age >= SHATTER_DEBRIS_MS) return;
    ctx.save();
    clipCaveInterior();
    const colors = burst.gift
      ? { dark: burst.gift.shade, light: burst.gift.wrap, ribbon: '#ffe191' }
      : { dark: '#4a91bd', light: '#c0efff' };
    ctx.translate(burst.x, burst.y);
    if (age < 145) {
      const expansion = age / 145;
      ctx.globalAlpha = 1 - expansion;
      ctx.strokeStyle = colors.dark;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i < 9; i++) {
        const angle = i * Math.PI * 2 / 9;
        const inner = 3 + expansion * 8;
        const outer = inner + 8 + i % 3 * 4 + expansion * 8;
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      }
      ctx.stroke();
      ctx.strokeStyle = colors.ribbon ?? colors.light;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    ctx.scale(0.64, 0.64);
    drawNutcrackerImpact(-NUTCRACKER_WIDTH / 2, 0, age, 1, colors);
    ctx.restore();
  }

  function shakeNutcrackerImpact(strike) {
    if (!strike || screen !== 'play' || reducedMotion.matches) return;
    const floorHit = strike.sinceFloorHit >= 0;
    const age = floorHit ? strike.sinceFloorHit : strike.sinceDrop;
    if (age < 0 || age >= 130) return;
    const kick = (floorHit ? 6 : 4) * (1 - age / 130);
    ctx.translate(Math.sin(age * 0.15) * kick * 0.6, Math.cos(age * 0.12) * kick);
  }

  function drawPlayerShatters() {
    for (const burst of fx.playerBursts) drawShatterBurst(burst, burst.age);
  }

  function clipIntactTiles(breachX) {
    if (breachX === null) return;
    const right = breachX + NUTCRACKER_WIDTH;
    ctx.beginPath();
    ctx.rect(0, 0, breachX, SIZE);
    ctx.rect(right, 0, SIZE - right, SIZE);
    ctx.clip();
  }

  function clipCaveInterior() {
    ctx.beginPath();
    ctx.rect(16, ICE_START_Y, SIZE - 32, FLOOR_TOP - ICE_START_Y);
    if (lavaBreachX !== null) ctx.rect(lavaBreachX, FLOOR_TOP, NUTCRACKER_WIDTH, LAVA_TOP - FLOOR_TOP);
    ctx.clip();
  }

  function drawLava(x, time) {
    const width = NUTCRACKER_WIDTH;
    const depth = SIZE - LAVA_TOP;
    if (classic) {
      ctx.fillStyle = '#b92619';
      ctx.fillRect(x, LAVA_TOP, width, depth);
      ctx.fillStyle = '#f45b1f';
      ctx.fillRect(x, LAVA_TOP, width, 4);
      ctx.fillRect(x + 4, LAVA_TOP + 5, 13, 2);
      ctx.fillRect(x + 26, LAVA_TOP + 6, 17, 2);
      ctx.fillStyle = '#ffd248';
      ctx.fillRect(x, LAVA_TOP, width, 2);
      ctx.fillRect(x + 8, LAVA_TOP + 3, 9, 1);
      ctx.fillRect(x + 29, LAVA_TOP + 4, 13, 1);
      return;
    }
    const lava = ctx.createLinearGradient(0, LAVA_TOP, 0, SIZE);
    lava.addColorStop(0, '#ffe278');
    lava.addColorStop(0.18, '#ff9a2f');
    lava.addColorStop(0.57, '#f54e25');
    lava.addColorStop(1, '#8d191a');
    ctx.fillStyle = lava;
    ctx.fillRect(x, LAVA_TOP, width, depth);
    ctx.fillStyle = '#fff2aa';
    ctx.fillRect(x, LAVA_TOP, width, 1.5);
    for (let i = 0; i < 3; i++) {
      const phase = (time * 19 + i * 11) % (width - 6);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,199,84,0.85)' : 'rgba(174,40,22,0.8)';
      ctx.fillRect(x + phase, LAVA_TOP + 2 + i * 2, 6, 1.2);
    }
  }

  function drawCaveBreaches(time = 0) {
    if (ceilingBreachX !== null) {
      const x = ceilingBreachX;
      const right = x + NUTCRACKER_WIDTH;
      ctx.fillStyle = classic ? '#201d2b' : '#132737';
      if (classic) {
        ctx.fillRect(x, 0, NUTCRACKER_WIDTH, ICE_START_Y);
        ctx.fillRect(x + 4, ICE_START_Y, NUTCRACKER_WIDTH - 8, 5);
      } else {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(right, 0); ctx.lineTo(right, ICE_START_Y + 4);
        ctx.lineTo(right - 7, ICE_START_Y - 1); ctx.lineTo(x + 6, ICE_START_Y + 2);
        ctx.lineTo(x, ICE_START_Y + 5); ctx.fill();
      }
    }
    if (lavaBreachX !== null) drawLava(lavaBreachX, time);
  }

  function drawNutcrackerStrike(strike) {
    if (!strike) return;
    const { x, pose, sinceDrop, sinceEnd, sinceFloorHit, deflected, dropping, opacity } = strike;
    const warningAge = NUTCRACKER_WARNING_MS + sinceDrop;

    ctx.save();
    if (sinceDrop < 0 && classic) {
      drawClassicNutcrackerWarning(x);
    } else if (sinceDrop < 0) {
      // Matching ceiling and floor marks show the exact width before the crash.
      ctx.fillStyle = 'rgba(163,224,249,0.16)';
      ctx.fillRect(x, ICE_START_Y, NUTCRACKER_WIDTH, FLOOR_TOP - ICE_START_Y);
      ctx.fillStyle = '#b1e7f8';
      ctx.fillRect(x, ICE_START_Y, NUTCRACKER_WIDTH, 3);
      ctx.fillRect(x, FLOOR_TOP - 3, NUTCRACKER_WIDTH, 3);
      drawNutcrackerCracks(x, warningAge);
    }
    const showToy = classic ? dropping || (deflected && sinceEnd < NUTCRACKER_TIP_MS + NUTCRACKER_REST_MS) : opacity > 0;
    if (showToy) {
      ctx.save();
      if (deflected) {
        ctx.beginPath();
        ctx.rect(NUTCRACKER_MIN_X, 0, SIZE - 2 * NUTCRACKER_MIN_X, FLOOR_TOP);
        ctx.clip();
      }
      if (!classic) ctx.globalAlpha *= opacity;
      drawNutcrackerToy(pose);
      ctx.restore();
    }
    if (!classic) {
      drawNutcrackerSnow(x, ICE_START_Y, warningAge, 1, false);
      drawNutcrackerImpact(x, ICE_START_Y, sinceDrop, 1);
      drawNutcrackerImpact(x, FLOOR_TOP, sinceFloorHit, -1);
      for (const burst of strike.bursts) drawShatterBurst(burst, sinceDrop - burst.at);
    }
    ctx.restore();
  }

  function santaRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function santaShape(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath();
    ctx.fill();
  }

  function santaOval(x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawClassicGiftBox(gift, scale) {
    // Each sprite pixel covers two playfield pixels, like the larger Classic sprites.
    const { halfWidth: width, halfHeight: height, round } = gift;
    const key = `${gift.classicWrap}/${width}/${height}/${!!round}`;
    let sprite = classicGiftSprites.get(key);
    if (!sprite) {
      sprite = document.createElement('canvas');
      sprite.width = width;
      sprite.height = height + 2;
      const g = sprite.getContext('2d');
      const center = Math.floor(width / 2);
      const middle = Math.floor(height / 2);
      const inside = (x, y) => x >= 0 && x < width && y >= 0 && y < height &&
        (!round || (x + 0.5 - width / 2) ** 2 + (y + 0.5 - height / 2) ** 2 <= (width / 2) ** 2);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (!inside(x, y)) continue;
          const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
          if (edge) g.fillStyle = '#281b32';
          else if (x === center || y === middle) g.fillStyle = '#ffde63';
          else g.fillStyle = y === height - 2 ? gift.shade : gift.classicWrap;
          g.fillRect(x, y + 2, 1, 1);
        }
      }
      g.fillStyle = '#281b32';
      g.fillRect(center - 3, 0, 2, 1);
      g.fillRect(center + 2, 0, 2, 1);
      g.fillStyle = '#ffde63';
      g.fillRect(center - 2, 1, 5, 1);
      g.fillRect(center, 2, 1, 2);
      classicGiftSprites.set(key, sprite);
    }
    ctx.drawImage(sprite, -width * scale, -(height + 4) * scale, width * 2 * scale, (height + 2) * 2 * scale);
  }

  function drawGiftBox(gift, scale = 1) {
    if (classic) {
      drawClassicGiftBox(gift, scale);
      return;
    }
    const w = gift.halfWidth * scale;
    const h = gift.halfHeight * scale;
    const ribbon = '#ffe191';
    ctx.save();
    if (gift.round) {
      ctx.beginPath();
      ctx.arc(0, 0, w, 0, Math.PI * 2);
      ctx.clip();
    }
    santaRect(-w, -h, w * 2, h * 2, gift.wrap);
    santaRect(-w, h * .70, w * 2, h * .30, gift.shade);
    santaRect(-w, -h, w * 2, h * .28, gift.shade);
    santaRect(-w * .14, -h, w * .28, h * 2, ribbon);
    santaRect(-w, -h * .14, w * 2, h * .26, ribbon);
    ctx.restore();
    santaOval(-w * .27, -h * .97, w * .28, h * .19, ribbon);
    santaOval(w * .28, -h * .97, w * .29, h * .19, ribbon);
    santaOval(0, -h * .82, w * .22, h * .17, '#fff0b3');
  }

  function drawSantaSleigh(age, direction, gifts) {
    if (age >= SANTA_EXIT_SECONDS) return;
    const x = santaX(age);
    ctx.save();
    ctx.translate(direction === 1 ? x : SIZE - x, santaY(age));
    ctx.scale(direction, 1);
    const carried = gifts.find(gift => age < gift.release);
    if (classic) {
      ctx.drawImage(img.classicHazards, ...classicSpriteRegions.sleigh, -42, -44, 120, 64);
      if (carried) {
        ctx.translate(-23, -22);
        drawGiftBox(carried, 0.6);
      }
      ctx.restore();
      return;
    }
    const trim = '#f6c875';
    const snow = '#f8eee0';
    const flick = (release) => Math.max(0, 1 - Math.abs(age - release) * 4);
    const toss = Math.max(...gifts.map(gift => flick(gift.release)));

    ctx.strokeStyle = '#dfae68';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(15, -14); ctx.quadraticCurveTo(33, -4, 53, -9); ctx.stroke();
    santaOval(54, 0, 13, 6.8, '#b77953');
    santaOval(63, -7, 6, 8, '#b77953');
    santaOval(68, -6, 5.6, 4.1, '#c7956d');
    santaOval(72, -7, 2.8, 2.8, '#f17a73');
    santaOval(65, -10, 1.4, 1.4, '#2a1e28');
    santaShape([[61, -12], [57, -20], [65, -16]], '#bd8359');
    ctx.strokeStyle = '#f1cea5';
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(61, -14); ctx.lineTo(58, -25); ctx.lineTo(56, -27);
    ctx.moveTo(59, -21); ctx.lineTo(63, -25);
    ctx.moveTo(64, -15); ctx.lineTo(64, -23); ctx.lineTo(67, -27);
    ctx.stroke();
    ctx.strokeStyle = '#a86e4f';
    ctx.lineWidth = 2.8;
    const stride = 3 * Math.sin(age * 9);
    ctx.beginPath();
    ctx.moveTo(46, 3); ctx.lineTo(41 + stride, 9); ctx.lineTo(37 + stride, 7);
    ctx.moveTo(60, 3); ctx.lineTo(65 - stride, 8); ctx.lineTo(69 - stride, 5);
    ctx.stroke();
    santaShape([[59, -5], [63, -4], [60, 4], [56, 4]], '#c74758');

    santaOval(-23, -10, 16, 15, '#a97648');
    santaOval(-25, -19, 11, 8, '#bc8952');
    if (carried) {
      ctx.save();
      ctx.translate(-25, -22);
      ctx.rotate(-.2);
      drawGiftBox(carried, 2 / 3);
      ctx.restore();
    }
    santaOval(-2, -9, 14, 13, '#cc465a');
    santaRect(-6, -3, 20, 4, '#522638');
    santaOval(5, -23, 11, 11, '#efad88');
    santaOval(9, -21, 7, 6, '#f6c2a6');
    santaOval(13, -22, 3.3, 2.7, '#e78d7e');
    santaOval(10, -26, 1.4, 1.4, '#2b2636');
    santaOval(3, -18, 9, 6.5, snow);
    santaOval(7, -14, 7, 7, snow);
    santaOval(11, -17, 4.3, 3.7, snow);
    santaShape([[-8, -28], [-12, -34], [-5, -43], [4, -42], [12, -35], [15, -28]], '#d44860');
    santaOval(3, -29, 12, 3.6, snow);
    santaOval(-12, -35, 4.2, 4.2, snow);
    ctx.strokeStyle = '#cf465a';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(9, -12); ctx.lineTo(18 + toss * 7, -12 - toss * 8); ctx.stroke();
    santaOval(19 + toss * 7, -12 - toss * 8, 4, 3.3, snow);

    santaShape([[-39, -10], [-27, -4], [11, -3], [23, -8], [31, -7],
      [26, 5], [11, 11], [-18, 11], [-33, 7]], '#a22f4a');
    santaShape([[-35, -7], [-24, 0], [14, 1], [28, -7], [24, 2], [12, 6], [-24, 6]], '#e65a65');
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-28, 7); ctx.lineTo(-23, 14); ctx.lineTo(12, 14);
    ctx.quadraticCurveTo(28, 15, 34, 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 9); ctx.lineTo(14, 14); ctx.stroke();
    ctx.restore();
  }

  function drawSantaGift(gift, age, direction) {
    const landingAge = gift.landing?.age ?? Infinity;
    const burst = age - landingAge;
    const visibleAfterLanding = classic ? 0 : GIFT_BURST_SECONDS;
    if (age < gift.release || burst >= visibleAfterLanding || age >= (gift.shatteredAt ?? Infinity)) return;
    const { x, y, angle } = giftPosition(gift, Math.min(age, landingAge), direction);
    ctx.save();
    if (burst >= 0) {
      // The ribbon and snow are cosmetic as soon as the gift lands.
      ctx.globalAlpha = 1 - burst / GIFT_BURST_SECONDS;
      for (let i = 0; i < 8; i++) {
        const dx = (i - 3.5) * (3 + burst * 19);
        const lift = 5 + Math.sin(burst / GIFT_BURST_SECONDS * Math.PI) * (6 + i % 3 * 6);
        const color = i % 2 === 0 ? '#ffe191' : '#c1e9f8';
        const atY = gift.landing.y - lift;
        santaShape([[x + dx, atY], [x + dx + 2.8, atY + 1], [x + dx - 1, atY + 4]], color);
      }
    } else {
      const surfaceY = overlapsBreach(x, 0, lavaBreachX) ? LAVA_TOP : FLOOR_TOP;
      if (!classic && y > 155) santaOval(x, surfaceY - 2, gift.halfWidth, 1.6, 'rgba(8,21,32,.36)');
      ctx.translate(x, y);
      ctx.rotate(angle);
      drawGiftBox(gift);
    }
    ctx.restore();
  }

  function drawSantaFlybys(blend) {
    if (santaFlybys.length === 0) return;
    ctx.save();
    clipCaveInterior();
    for (const { startTick, direction, gifts } of santaFlybys) {
      const age = hazardAge(startTick, blend) / 1000;
      if (age < 0) continue;
      drawSantaSleigh(age, direction, gifts);
      for (const gift of gifts) drawSantaGift(gift, age, direction);
    }
    ctx.restore();
  }

  function getClassicGodSprites() {
    if (classicGodSprites) return classicGodSprites;

    const eyes = document.createElement('canvas');
    eyes.width = 16;
    eyes.height = 6;
    const ink = eyes.getContext('2d');
    ink.translate(eyes.width / 2, eyes.height / 2);
    for (const side of [-1, 1]) {
      ink.save();
      ink.scale(side, 1);
      ink.fillStyle = '#102040';
      ink.fillRect(1, 0, 2, 3);
      ink.fillRect(3, -2, 2, 5);
      ink.fillRect(5, -3, 3, 6);
      ink.fillStyle = '#fff';
      ink.fillRect(2, 1, 1, 1);
      ink.fillRect(3, -1, 2, 3);
      ink.fillRect(5, -2, 2, 4);
      ink.restore();
    }

    // Draw the ball and eyes as one sprite so they share a single pixel grid.
    const ball = document.createElement('canvas');
    ball.width = img.ball.width;
    ball.height = img.ball.height;
    const paint = ball.getContext('2d');
    paint.drawImage(img.ball, 0, 0);
    const center = Math.round(BALL_SIZE / 2);
    paint.drawImage(eyes, center - eyes.width / 2, center - 2 - eyes.height / 2);
    classicGodSprites = { eyes, ball };
    return classicGodSprites;
  }

  function drawGodEyes(x, y) {
    ctx.save();
    if (classic) {
      const { eyes } = getClassicGodSprites();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(eyes, x - eyes.width / 2, y - eyes.height / 2);
      ctx.restore();
      return;
    }
    ctx.translate(x, y);
    const flash = reducedMotion.matches ? 0 : fx.godGlow;
    const radius = 10 + flash * 9;
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    glow.addColorStop(0, `rgba(255,239,176,${0.42 + flash * 0.48})`);
    glow.addColorStop(1, 'rgba(255,217,119,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

    ctx.fillStyle = '#fff';
    ctx.shadowColor = '#ffebac';
    ctx.shadowBlur = (2.5 + flash * 5) * scale;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 1.0, -0.9);
      ctx.lineTo(side * 5.85, -2.7);
      ctx.quadraticCurveTo(side * 6.4, 1.5, side * 3.9, 1.9);
      ctx.quadraticCurveTo(side * 1.75, 2.25, side * 1.0, -0.9);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGodModeStatus() {
    const unranked = usedGodModeThisRun && (screen === 'play' || screen === 'dying');
    if (!godMode && !unranked) return;
    const label = godMode ? (unranked ? 'GOD MODE · UNRANKED' : 'GOD MODE') : 'UNRANKED';
    ctx.save();
    ctx.font = `bold 9px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const right = SIZE - 20;
    const width = Math.ceil(ctx.measureText(label).width) + (godMode ? 26 : 14);
    const x = right - width;
    ctx.fillStyle = classic ? '#000' : '#201c29';
    ctx.fillRect(x, 2, width, 13);
    if (!classic) {
      ctx.strokeStyle = '#e8cc7b';
      ctx.lineWidth = 0.75;
      ctx.strokeRect(x, 2, width, 13);
    }
    ctx.fillStyle = classic ? '#fff' : '#fff0c9';
    ctx.fillText(label, right - 6, 9);
    if (godMode) {
      ctx.beginPath();
      ctx.rect(x, 2, width, 13);
      ctx.clip();
      ctx.translate(x + 11, 9);
      ctx.scale(0.7, 0.7);
      drawGodEyes(0, 0);
    }
    ctx.restore();
  }

  const art = {
    bg: null, tiles: [], tileOf: [],

    rebuild() {
      // cave backdrop, pre-rendered at screen resolution
      const bg = document.createElement('canvas');
      bg.width = bg.height = canvas.width;
      const g = bg.getContext('2d');
      g.scale(scale, scale);
      const r = seeded(42);
      let grd = g.createLinearGradient(0, 0, 0, SIZE);
      grd.addColorStop(0, '#0a1724');
      grd.addColorStop(0.55, '#14293b');
      grd.addColorStop(1, '#22394c');
      g.fillStyle = grd; g.fillRect(0, 0, SIZE, SIZE);
      // rock texture
      for (let k = 0; k < 520; k++) {
        const light = r() < 0.4;
        g.fillStyle = light ? `rgba(170,210,240,${0.015 + r() * 0.035})` : `rgba(0,5,12,${0.05 + r() * 0.12})`;
        g.beginPath();
        g.ellipse(r() * SIZE, r() * SIZE, 1 + r() * 16, 1 + r() * 9, r() * 3.14, 0, Math.PI * 2);
        g.fill();
      }
      // cracks
      g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = 0.4;
      for (let k = 0; k < 14; k++) {
        let x = r() * SIZE, y = r() * SIZE;
        g.beginPath(); g.moveTo(x, y);
        for (let s = 0; s < 6; s++) { x += (r() - 0.5) * 18; y += r() * 12; g.lineTo(x, y); }
        g.stroke();
      }
      // cold light from above
      grd = g.createRadialGradient(SIZE / 2, -40, 10, SIZE / 2, -40, 260);
      grd.addColorStop(0, 'rgba(150,220,255,0.28)');
      grd.addColorStop(1, 'rgba(150,220,255,0)');
      g.fillStyle = grd; g.fillRect(0, 0, SIZE, SIZE);
      for (const [x0, w, a] of [[70, 40, 0.06], [175, 60, 0.045], [230, 25, 0.05]]) {
        grd = g.createLinearGradient(0, 16, 0, FLOOR_TOP);
        grd.addColorStop(0, `rgba(200,240,255,${a})`);
        grd.addColorStop(1, 'rgba(200,240,255,0)');
        g.fillStyle = grd;
        g.beginPath(); g.moveTo(x0, 16); g.lineTo(x0 + w, 16); g.lineTo(x0 + w * 2.2 + 30, FLOOR_TOP); g.lineTo(x0 + 30, FLOOR_TOP); g.fill();
      }
      // vignette
      grd = g.createRadialGradient(SIZE / 2, SIZE / 2, 90, SIZE / 2, SIZE / 2, 230);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(1, 'rgba(0,0,0,0.55)');
      g.fillStyle = grd; g.fillRect(0, 0, SIZE, SIZE);
      this.bg = bg;

      // studded metal wall tiles (the original's pyramid shape), three variants
      this.tiles = [0, 1, 2].map((v) => this.makeTile(seeded(100 + v), v));
      const tr = seeded(9);
      this.tileOf = Array.from({ length: 80 }, () => Math.floor(tr() * 3));
    },

    makeTile(r, variant) {
      const px = Math.ceil(16 * scale);
      const t = document.createElement('canvas');
      t.width = t.height = px;
      const g = t.getContext('2d');
      g.scale(px / 16, px / 16);
      const face = (pts, c0, c1, gx0, gy0, gx1, gy1) => {
        const grd = g.createLinearGradient(gx0, gy0, gx1, gy1);
        grd.addColorStop(0, c0); grd.addColorStop(1, c1);
        g.fillStyle = grd;
        g.beginPath(); g.moveTo(...pts[0]); g.lineTo(...pts[1]); g.lineTo(...pts[2]); g.closePath(); g.fill();
      };
      face([[0, 0], [16, 0], [8, 8]], '#e8eef4', '#9aa7b5', 0, 0, 0, 8);   // top (lit)
      face([[0, 0], [0, 16], [8, 8]], '#8c98a6', '#6c7785', 0, 0, 8, 0);   // left
      face([[16, 0], [16, 16], [8, 8]], '#3a434e', '#4c5663', 16, 0, 8, 0); // right
      face([[0, 16], [16, 16], [8, 8]], '#1b2027', '#2c333c', 0, 16, 0, 8); // bottom (shadow)
      // brushed-metal scratches
      for (let k = 0; k < 26; k++) {
        g.strokeStyle = r() < 0.5 ? `rgba(255,255,255,${0.05 + r() * 0.12})` : `rgba(0,0,0,${0.08 + r() * 0.15})`;
        g.lineWidth = 0.15;
        const x = r() * 16, y = r() * 16, a = r() * 3.14, l = 1 + r() * 3;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
      }
      // edges
      g.lineWidth = 0.35;
      g.strokeStyle = 'rgba(255,255,255,0.55)';
      g.beginPath(); g.moveTo(0.2, 0.2); g.lineTo(8, 8); g.lineTo(15.8, 0.2); g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.45)';
      g.beginPath(); g.moveTo(0.2, 15.8); g.lineTo(8, 8); g.lineTo(15.8, 15.8); g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.7)'; g.lineWidth = 0.5;
      g.strokeRect(0.25, 0.25, 15.5, 15.5);
      // apex glint
      const sp = g.createRadialGradient(7.6, 7.4, 0, 7.6, 7.4, 2.4);
      sp.addColorStop(0, 'rgba(255,255,255,0.95)'); sp.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = sp; g.fillRect(4, 4, 8, 8);
      // a little rust or frost on some
      if (variant === 1) {
        for (let k = 0; k < 18; k++) { g.fillStyle = `rgba(150,80,40,${0.1 + r() * 0.2})`; g.beginPath(); g.arc(r() * 16, 10 + r() * 6, 0.3 + r() * 0.8, 0, 7); g.fill(); }
      } else if (variant === 2) {
        for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(235,248,255,${0.2 + r() * 0.5})`; g.beginPath(); g.arc(r() * 16, r() * 7, 0.2 + r() * 0.5, 0, 7); g.fill(); }
      }
      return t;
    },

    drawWalls() {
      let n = 0;
      for (let x = 0; x <= FLOOR_TOP; x += 16) {
        for (const [tx, ty] of [[x, 0], [0, x], [FLOOR_TOP, x], [x, FLOOR_TOP]]) {
          const tile = this.tiles[this.tileOf[n++ % this.tileOf.length]];
          if (ty === FLOOR_TOP && overlapsBreach(tx, 16, lavaBreachX)) continue;
          ctx.drawImage(tile, tx, ty, 16, 16);
        }
      }
    },

    // bumpy snow along an edge
    snowBank(y, dir, seed, breachX) {
      const r = seeded(seed);
      ctx.save();
      clipIntactTiles(breachX);
      ctx.beginPath();
      ctx.moveTo(16, y);
      for (let x = 16; x <= 288; x += 3 + r() * 4) ctx.lineTo(x, y + dir * (0.8 + r() * 2.6));
      ctx.lineTo(288, y); ctx.closePath();
      const grd = ctx.createLinearGradient(0, y, 0, y + dir * 3.5);
      grd.addColorStop(0, '#f4fbff'); grd.addColorStop(1, '#bcd9ee');
      ctx.fillStyle = grd; ctx.fill();
      ctx.restore();
    },

    drawIcicle(i, x, y, vel, time) {
      const s = icicleShapes[i];
      // motion trail when falling fast
      if (vel > 1.2) {
        const top = y - vel * 3.5, grd = ctx.createLinearGradient(0, top, 0, y + 4);
        grd.addColorStop(0, 'rgba(200,240,255,0)');
        grd.addColorStop(1, `rgba(200,240,255,${Math.min(0.35, vel * 0.06)})`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.moveTo(x + 2.5, top); ctx.lineTo(x + 5.5, top); ctx.lineTo(x + 8, y + 4); ctx.lineTo(x, y + 4);
        ctx.fill();
      }
      this.icicleBody(s, x, y);
      // glint that slides down the ice
      const ph = (time * 0.35 + s.glint) % 1;
      if (ph < 0.3) {
        const t = ph / 0.3, gy = y + 2 + t * (s.len - 6), gx = x + 2.6 + (s.tipX - 4) * t * 0.6;
        this.sparkle(gx, gy, 1.6 * Math.sin(t * Math.PI));
      }
      // a water drip forming at the tip while it hangs
      if (vel === 0 && y === ICE_START_Y) {
        const d = (time * 0.5 + s.drip) % 1;
        const tipY = y + s.len;
        ctx.fillStyle = 'rgba(210,240,255,0.85)';
        ctx.beginPath();
        if (d < 0.8) ctx.arc(x + s.tipX, tipY + d * 0.8, 0.3 + d * 0.5, 0, Math.PI * 2);
        else ctx.arc(x + s.tipX, tipY + 0.8 + (d - 0.8) * 60, 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    },

    icicleBody(s, x, y) {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(...s.left[0]);
      for (const p of s.left) ctx.lineTo(...p);
      for (let k = s.right.length - 1; k >= 0; k--) ctx.lineTo(...s.right[k]);
      ctx.closePath();
      const grd = ctx.createLinearGradient(0, 0, 8, 0);
      grd.addColorStop(0, 'rgba(120,195,235,0.8)');
      grd.addColorStop(0.3, 'rgba(235,252,255,0.97)');
      grd.addColorStop(0.5, 'rgba(175,228,252,0.85)');
      grd.addColorStop(1, 'rgba(60,140,200,0.85)');
      ctx.fillStyle = grd;
      ctx.fill();
      // cloudy core
      const core = ctx.createLinearGradient(0, 0, 0, s.len);
      core.addColorStop(0, 'rgba(255,255,255,0.55)');
      core.addColorStop(0.6, 'rgba(255,255,255,0)');
      ctx.fillStyle = core; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 0.35;
      ctx.stroke();
      // highlight streak
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 0.55;
      ctx.beginPath(); ctx.moveTo(2.4, 1); ctx.lineTo(2.2 + (s.tipX - 4) * 0.7 + 1.2, s.len * 0.72); ctx.stroke();
      ctx.restore();
    },

    sparkle(x, y, r) {
      if (r <= 0) return;
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2); ctx.lineTo(x + r * 0.3, y - r * 0.3); ctx.lineTo(x + r * 2, y);
      ctx.lineTo(x + r * 0.3, y + r * 0.3); ctx.lineTo(x, y + r * 2); ctx.lineTo(x - r * 0.3, y + r * 0.3);
      ctx.lineTo(x - r * 2, y); ctx.lineTo(x - r * 0.3, y - r * 0.3); ctx.closePath();
      ctx.fill();
      ctx.restore();
    },

    drawBall(time, mood) {
      if (mood === 'hidden') return;
      const r = 9.5, cx = view.x + r, bottom = view.y + 19;
      // contact shadow shrinks as the ball rises
      const surface = fitsInLavaGap(view.x) ? LAVA_TOP : FLOOR_TOP;
      const shadowY = surface - 0.5;
      const k = Math.max(0.3, 1 - (surface - bottom) / 180);
      const sh = ctx.createRadialGradient(cx, shadowY, 0, cx, shadowY, 10 * k);
      sh.addColorStop(0, `rgba(0,10,25,${0.6 * k})`); sh.addColorStop(1, 'rgba(0,10,25,0)');
      ctx.fillStyle = sh;
      ctx.beginPath(); ctx.ellipse(cx, shadowY, 11 * k, 2.6 * k, 0, 0, Math.PI * 2); ctx.fill();

      const sq = fx.squash;
      ctx.save();
      ctx.translate(cx, bottom);
      ctx.scale(1 + sq * 0.55, 1 - sq * 0.6);
      ctx.translate(0, -r);
      ctx.rotate(fx.tilt * 0.06);

      // glossy marble body
      let grd = ctx.createRadialGradient(-3.2, -4.2, 0.5, 0, 0, r);
      grd.addColorStop(0, '#d6f0ff');
      grd.addColorStop(0.18, '#5fb4ff');
      grd.addColorStop(0.62, '#1653d1');
      grd.addColorStop(0.92, '#0a2370');
      grd.addColorStop(1, '#06164a');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      // bounce light from the snow
      grd = ctx.createRadialGradient(1.5, 6.5, 1, 0, 0, r);
      grd.addColorStop(0, 'rgba(170,230,255,0.5)'); grd.addColorStop(0.7, 'rgba(170,230,255,0)');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      // rim light
      ctx.strokeStyle = 'rgba(160,220,255,0.45)'; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.arc(0, 0, r - 0.4, 0.2, 2.2); ctx.stroke();
      // window reflection
      ctx.save();
      ctx.rotate(-0.6);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.ellipse(-1.2, -6.6, 3.4, 1.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-4.6, -4, 0.75, 0, Math.PI * 2); ctx.fill();

      if (godMode) drawGodEyes(0, -2);
      else this.drawGooglyEyes(mood);
      // mouth: a little smile, or "=O" when an icicle is coming
      const worried = !godMode && fx.worried > 0.3;
      ctx.fillStyle = '#1a0a14';
      ctx.strokeStyle = '#1a0a14';
      if ((!godMode && mood === 'dead') || worried) {
        const o = mood === 'dead' ? 1.6 : 1 + fx.worried * 0.5;
        ctx.beginPath(); ctx.ellipse(0, 4, o * 0.9, o * 1.15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d0506a';
        ctx.beginPath(); ctx.ellipse(0, 4 + o * 0.5, o * 0.5, o * 0.4, 0, 0, Math.PI * 2); ctx.fill();
      } else if (!godMode && mood === 'sleep') {
        ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.arc(0, 4.2, 0.8, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.lineWidth = 0.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, 2.6, 2.2, 0.35, Math.PI - 0.35); ctx.stroke();
      }
      // nervous sweat
      if (worried && mood !== 'dead') {
        const sy = -6 + ((time * 6) % 6);
        ctx.fillStyle = 'rgba(190,235,255,0.9)';
        ctx.beginPath();
        ctx.moveTo(7.2, sy - 1.6);
        ctx.quadraticCurveTo(8.6, sy + 0.4, 7.2, sy + 0.9);
        ctx.quadraticCurveTo(5.8, sy + 0.4, 7.2, sy - 1.6);
        ctx.fill();
      }
      ctx.restore();

      if (mood === 'sleep') {
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        for (let k = 0; k < 3; k++) {
          const t = (time * 0.4 + k / 3) % 1;
          ctx.globalAlpha = Math.sin(t * Math.PI);
          ctx.font = `bold ${5 + t * 6}px ${SILLY_FONT}`;
          ctx.fillText('z', cx + 8 + t * 14, view.y - 2 - t * 22);
        }
        ctx.globalAlpha = 1;
      }
    },

    drawGooglyEyes(mood) {
      const p = fx.pupil;
      for (const ex of [-3.3, 3.3]) {
        const ey = -2;
        const grd = ctx.createRadialGradient(ex - 0.8, ey - 0.9, 0.3, ex, ey, 3.2);
        grd.addColorStop(0, '#ffffff'); grd.addColorStop(0.75, '#eef2f5'); grd.addColorStop(1, '#b9c3cc');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(ex, ey, 3.15, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 0.3; ctx.stroke();
        if (mood === 'dead') {
          ctx.strokeStyle = '#111'; ctx.lineWidth = 0.75; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ex - 1.5, ey - 1.5); ctx.lineTo(ex + 1.5, ey + 1.5);
          ctx.moveTo(ex + 1.5, ey - 1.5); ctx.lineTo(ex - 1.5, ey + 1.5);
          ctx.stroke();
        } else if (mood === 'sleep') {
          ctx.strokeStyle = '#111'; ctx.lineWidth = 0.6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(ex, ey - 0.2, 1.7, 0.2, Math.PI - 0.2); ctx.stroke();
        } else {
          const wob = ex < 0 ? 1 : -1; // pupils jiggle a little out of sync
          const px = ex + p.x + p.vx * 0.3 * wob, py = ey + p.y + p.vy * 0.3 * wob;
          ctx.fillStyle = '#0b0b0f';
          ctx.beginPath(); ctx.arc(px, py, 1.55, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(px - 0.5, py - 0.55, 0.42, 0, Math.PI * 2); ctx.fill();
        }
      }
    },

    drawParticles() {
      for (const q of fx.parts) {
        const a = 1 - q.life / q.max;
        if (q.type === 'shard') {
          ctx.save();
          ctx.globalAlpha = Math.min(1, a * 1.5);
          ctx.translate(q.x, q.y); ctx.rotate(q.rot);
          ctx.fillStyle = 'rgba(210,242,255,0.9)';
          ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 0.25;
          ctx.beginPath(); ctx.moveTo(0, -q.size); ctx.lineTo(q.size * 0.5, q.size * 0.6); ctx.lineTo(-q.size * 0.6, q.size * 0.3); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        } else {
          const rr = q.size * (1 + q.life / q.max * 3);
          const grd = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rr);
          grd.addColorStop(0, `rgba(235,248,255,${0.5 * a})`); grd.addColorStop(1, 'rgba(235,248,255,0)');
          ctx.fillStyle = grd;
          ctx.beginPath(); ctx.arc(q.x, q.y, rr, 0, Math.PI * 2); ctx.fill();
        }
      }
    },

    drawSnow() {
      ctx.fillStyle = 'rgba(235,247,255,0.7)';
      for (const f of fx.snow) {
        ctx.globalAlpha = 0.35 + 0.4 * f.s;
        ctx.beginPath(); ctx.arc(f.x + Math.sin(f.ph) * 3, f.y, f.s * 0.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    },

    drawScene(time, mood, strike, blend) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(this.bg, 0, 0);
      ctx.restore();
      this.drawSnow();
      this.drawWalls();
      this.snowBank(FLOOR_TOP, -1, 11, lavaBreachX);
      this.snowBank(16, 1, 12, ceilingBreachX);
      drawCaveBreaches(time);
      drawSantaFlybys(blend);
      drawNutcrackerStrike(strike);
      drawPlayerShatters();
      this.drawBall(time, mood);
      this.drawParticles();
      // Keep icicles visible in front of the other gameplay sprites.
      for (let i = 0; i < ICE_COUNT; i++) {
        if (view.ice[i] < 0) continue;
        this.drawIcicle(i, iceXs[i], view.ice[i], iceVel[i], time);
      }
    },

    // big icy 3D text
    title(str, x, y, size, maxW) {
      ctx.save();
      ctx.font = `${size}px ${BLACK_FONT}`;
      const w = ctx.measureText(str).width;
      if (w > maxW) { size *= maxW / w; ctx.font = `${size}px ${BLACK_FONT}`; }
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      for (let d = 4; d > 0; d--) { // extrusion
        ctx.fillStyle = `rgb(${10 + d * 6},${40 + d * 12},${70 + d * 15})`;
        ctx.fillText(str, x + d * 0.5, y + d * 0.7);
      }
      ctx.strokeStyle = '#04182c'; ctx.lineWidth = size * 0.1;
      ctx.strokeText(str, x, y);
      const grd = ctx.createLinearGradient(0, y, 0, y + size);
      grd.addColorStop(0, '#ffffff'); grd.addColorStop(0.45, '#bdeeff'); grd.addColorStop(0.5, '#7fd0f5'); grd.addColorStop(1, '#2d8fd0');
      ctx.fillStyle = grd;
      ctx.fillText(str, x, y);
      ctx.restore();
      return size;
    },

    silly(str, x, y, size, color, rot) {
      ctx.save();
      ctx.translate(x, y); ctx.rotate(rot);
      ctx.font = `bold ${size}px ${SILLY_FONT}`;
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#2a1200'; ctx.lineWidth = size * 0.22;
      ctx.strokeText(str, 0, 0);
      ctx.fillStyle = color; ctx.fillText(str, 0, 0);
      ctx.restore();
    },

    panel(x, y, w, h) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 7);
      ctx.fillStyle = 'rgba(8,24,40,0.62)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,235,255,0.45)'; ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    },

    keycap(label, x, y) {
      ctx.save();
      ctx.beginPath(); ctx.roundRect(x, y, 13, 13, 2.5);
      const grd = ctx.createLinearGradient(0, y, 0, y + 13);
      grd.addColorStop(0, '#f2f7fb'); grd.addColorStop(1, '#a7b6c4');
      ctx.fillStyle = grd; ctx.fill();
      ctx.strokeStyle = '#3c4a57'; ctx.lineWidth = 0.6; ctx.stroke();
      ctx.fillStyle = '#17212b'; ctx.font = `bold 9px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(label, x + 6.5, y + 2.5);
      ctx.restore();
    },

    wrap(str, x, y, maxW, lineH) {
      const words = str.split(' ');
      let line = '';
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lineH; }
        else line = test;
      }
      ctx.fillText(line, x, y);
      return y + lineH;
    },

    heading(time) {
      const bob = Math.sin(time * 2) * 1.5;
      this.title('WATCH OUT!', SIZE / 2, 26 + bob, 40, 262);
      this.silly('Oh noes!! =O', SIZE / 2 + 52, 68 + bob * 0.5, 15, '#ffd84a', -0.12 + Math.sin(time * 3) * 0.04);
    },

    draw(time, strike, blend) {
      ctx.textBaseline = 'top';
      if (screen === 'play' || screen === 'dying') {
        ctx.save();
        if (fx.shake > 0.2) ctx.translate((rand() - 0.5) * fx.shake, (rand() - 0.5) * fx.shake);
        shakeNutcrackerImpact(strike);
        this.drawScene(time, fx.dead ? 'dead' : 'alive', strike, blend);
        ctx.restore();
        this.hud();
        if (fx.dead) this.ohNoes();
      } else if (screen === 'menu') {
        this.drawScene(time, 'alive');
        this.dim(0.35);
        this.heading(time);
        this.menu();
      } else if (screen === 'info') {
        this.drawScene(time, 'alive');
        this.dim(0.45);
        this.heading(time);
        this.info();
      } else if (screen === 'quit') {
        this.drawScene(time, 'sleep');
        this.dim(0.3);
        this.quit();
      } else if (screen === 'scores') {
        this.drawScene(time, 'hidden');
        this.dim(0.5);
        this.scores(time);
      }
      if (fx.flash > 0.02) {
        ctx.fillStyle = `rgba(255,255,255,${fx.flash * 0.8})`;
        ctx.fillRect(0, 0, SIZE, SIZE);
      }
    },

    dim(a) { ctx.fillStyle = `rgba(3,10,20,${a})`; ctx.fillRect(0, 0, SIZE, SIZE); },

    hud() {
      ctx.save();
      const s = 1 + fx.scoreBump * 0.25;
      ctx.translate(22, 38); ctx.scale(s, s);
      ctx.font = `18px ${BLACK_FONT}`;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(2,14,28,0.9)'; ctx.lineWidth = 4;
      const str = `Score: ${score}`;
      ctx.strokeText(str, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(120,210,255,0.9)'; ctx.shadowBlur = 8 * scale / 3;
      ctx.fillText(str, 0, 0);
      ctx.restore();
      if (highScore > 0) {
        ctx.save();
        ctx.font = `bold 10px ${FONT}`; ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(210,235,255,0.75)';
        ctx.fillText(`Best: ${highScore}`, 282, 42);
        ctx.restore();
      }
    },

    ohNoes() {
      const t = Math.min(1, fx.deathT / 12);
      const s = 2.6 - 1.6 * (1 - Math.pow(1 - t, 3)) + Math.sin(fx.deathT * 0.5) * 0.03;
      ctx.save();
      ctx.translate(SIZE / 2, 120);
      ctx.rotate(-0.1);
      ctx.scale(s, s);
      ctx.globalAlpha = t;
      ctx.textBaseline = 'middle';
      this.silly('OH NOES!!', 0, 0, 34, '#ff5a4f', 0);
      ctx.restore();
    },

    menu() {
      this.panel(52, 86, 200, 132);
      const items = ['Start Game', `Difficulty: ${difficulty} (${DIFF_NAMES[difficulty]})`, 'Info', 'Quit', 'Leaderboard'];
      ctx.font = `bold 14px ${FONT}`;
      items.forEach((label, k) => {
        const y = 95 + k * 24;
        this.keycap(String(k + 1), 66, y);
        ctx.fillStyle = k === 4 ? '#ffd84a' : '#f2fbff';
        ctx.fillText(label, 88, y);
      });
      ctx.save();
      ctx.font = `bold 11px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillStyle = '#d8efff';
      ctx.fillText(`The high score of this session is ${highScore}`, SIZE / 2, 226, 268);
      const line = resultLine();
      if (line) {
        ctx.fillStyle = lastResult?.newBest ? '#ffd84a' : '#d8efff';
        ctx.fillText(line, SIZE / 2, 241, 268);
      }
      ctx.font = `9px ${FONT}`; ctx.fillStyle = 'rgba(200,225,245,0.6)';
      ctx.fillText(touch ? 'Tap a row to pick it' : 'Press G for the classic 2005 graphics', SIZE / 2, 257);
      ctx.restore();
    },

    scores(time) {
      this.title('LEADERBOARD', SIZE / 2, 22 + Math.sin(time * 2), 28, 250);
      const d = board.diff;
      // difficulty tabs
      for (let k = 1; k <= 3; k++) {
        const x = 28 + (k - 1) * 83, on = k === d;
        ctx.save();
        ctx.beginPath(); ctx.roundRect(x, 58, 80, 19, 9.5);
        ctx.fillStyle = on ? 'rgba(160,225,255,0.9)' : 'rgba(8,24,40,0.62)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(190,235,255,0.45)'; ctx.lineWidth = 0.8; ctx.stroke();
        ctx.font = `bold 11px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillStyle = on ? '#0b1d2e' : '#d8efff';
        ctx.fillText(`${touch ? '' : `${k}  `}${DIFF_NAMES[k]}`, x + 40, 62);
        ctx.restore();
      }
      this.panel(28, 82, 248, 172);
      ctx.save();
      const list = board.data[d], status = board.status[d];
      const me = playerName.toLowerCase();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#d8efff';
      ctx.font = `bold 13px ${FONT}`;
      if (!list && status === 'error') ctx.fillText("Couldn't reach the leaderboard.", SIZE / 2, 158);
      else if (!list) ctx.fillText('Loading...', SIZE / 2, 158);
      else if (list.length === 0) {
        ctx.fillText('No scores yet.', SIZE / 2, 150);
        ctx.fillStyle = '#ffd84a';
        ctx.fillText('Be the first!', SIZE / 2, 168);
      } else {
        const medals = ['#ffd84a', '#d9e2ea', '#d99a5b'];
        list.slice(0, 10).forEach((row, i) => {
          const y = 89 + i * 16.3;
          const mine = row.name.toLowerCase() === me;
          if (mine) {
            ctx.fillStyle = 'rgba(255,216,74,0.18)';
            ctx.beginPath(); ctx.roundRect(34, y - 2, 236, 15, 4); ctx.fill();
          }
          if (i < 3) {
            ctx.fillStyle = medals[i];
            ctx.beginPath(); ctx.arc(47, y + 5.5, 6, 0, Math.PI * 2); ctx.fill();
          }
          ctx.textAlign = 'center';
          ctx.font = `bold 9px ${FONT}`;
          ctx.fillStyle = i < 3 ? '#2a1200' : 'rgba(216,239,255,0.7)';
          ctx.fillText(String(i + 1), 47, y + 1);
          ctx.textAlign = 'left';
          ctx.font = `bold 12px ${FONT}`;
          ctx.fillStyle = mine ? '#ffd84a' : '#f2fbff';
          ctx.fillText(row.name, 60, y, 150);
          ctx.textAlign = 'right';
          ctx.fillText(String(row.score), 264, y);
        });
      }
      ctx.textAlign = 'center';
      ctx.font = `bold 10px ${FONT}`;
      ctx.fillStyle = '#d8efff';
      ctx.fillText(`Playing as ${playerName || '(no name yet)'} - ${touch ? 'tap here' : 'press N'} to change`, SIZE / 2, 260, 268);
      ctx.font = `9px ${FONT}`; ctx.fillStyle = 'rgba(200,225,245,0.6)';
      ctx.fillText(touch ? 'Tap a tab to switch boards, anywhere else to go back' : '1-3: switch board   5: back to the menu', SIZE / 2, 274, 268);
      ctx.restore();
    },

    info() {
      this.panel(28, 92, 248, 134);
      ctx.save();
      ctx.fillStyle = '#f2fbff';
      ctx.font = `bold 15px ${SILLY_FONT}`;
      ctx.fillText('Info!!!', 40, 100);
      ctx.font = `bold 12px ${FONT}`;
      let y = 122;
      if (touch) {
        y = this.wrap('Use the arrow pad to move the ball left and right.', 40, y, 224, 15);
        y = this.wrap('Press JUMP to jump.', 40, y, 224, 15);
      } else {
        y = this.wrap('Move with Left / Right or A / D.', 40, y, 224, 15);
        y = this.wrap('Jump with Up or W.', 40, y, 224, 15);
        y = this.wrap('Toggle God Mode with X.', 40, y, 224, 15);
      }
      y = this.wrap('Dodge the icicles. In OH NOES, jump over lava.', 40, y, 224, 15);
      ctx.fillStyle = 'rgba(210,235,255,0.75)';
      ctx.font = `11px ${FONT}`;
      ctx.fillText(touch ? '(Tap to return to the menu)' : '(Press 3 to return to the menu)', 40, y + 6);
      ctx.restore();
    },

    quit() {
      this.panel(28, 70, 248, 80);
      ctx.save();
      ctx.fillStyle = '#f2fbff';
      ctx.font = `bold 13px ${FONT}`;
      ctx.fillText('This program is now closed.', 40, 82);
      ctx.fillText('>_> Seriously. It doesn\'t exist.', 40, 100);
      ctx.fillText('You might want to click on the X though.', 40, 118, 228);
      if (touch) {
        ctx.font = `11px ${FONT}`; ctx.fillStyle = 'rgba(210,235,255,0.75)';
        ctx.fillText('(Or tap to come back)', 40, 160);
      }
      ctx.restore();
    },
  };

  // =========================================================================
  // The original 2005 look
  // =========================================================================
  const old = {
    text(str, x, y, size, bold = false, maxWidth = SIZE - x - 4) {
      ctx.font = `${bold ? 'bold ' : ''}${size}px ${FONT}`;
      // the original 30px title was wider than the window; shrink anything that doesn't fit
      const w = ctx.measureText(str).width;
      if (w > maxWidth) ctx.font = `${bold ? 'bold ' : ''}${size * maxWidth / w}px ${FONT}`;
      ctx.fillText(str, x, y);
    },
    drawWall() {
      for (let x = 0; x <= FLOOR_TOP; x += 16) {
        ctx.drawImage(img.wall, x, 0);
        ctx.drawImage(img.wall, 0, x);
        ctx.drawImage(img.wall, FLOOR_TOP, x);
        if (!overlapsBreach(x, 16, lavaBreachX)) ctx.drawImage(img.wall, x, FLOOR_TOP);
      }
    },
    draw(strike, blend) {
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = '#000';
      ctx.textBaseline = 'top';
      const t = this.text.bind(this);
      switch (screen) {
        case 'menu':
          t('Watch Out! Oh noes!! =O', 10, 40, 30);
          t('1. Start Game', 20, 100, 14);
          t(`2. Difficulty: ${difficulty}`, 20, 120, 14);
          t('3. Info', 20, 140, 14);
          t('4. Quit', 20, 160, 14);
          t('5. Leaderboard', 20, 180, 14);
          t(`The high score of this session is ${highScore}`, 20, 200, 14);
          if (resultLine()) t(resultLine(), 20, 215, 14);
          if (!touch) t('Press G for the new graphics', 20, 270, 10);
          break;
        case 'info':
          t('Watch Out! Oh noes!! =O', 10, 40, 30);
          t('Info!!!', 5, 100, 14);
          t(touch ? 'Use the arrow pad to move the ball left and right.' : 'Move with Left / Right or A / D.', 5, 115, 14);
          t(touch ? 'Press JUMP to jump.' : 'Jump with Up or W.', 5, 130, 14);
          t('Dodge the icicles. In OH NOES, jump over lava.', 5, 145, 14);
          if (!touch) t('Toggle God Mode with X.', 5, 162, 14);
          t(touch ? '(Tap to return to the menu)' : '(Press 3 to return to the menu)', 5, 183, 14);
          break;
        case 'scores': {
          const d = board.diff, list = board.data[d];
          t('Leaderboard', 10, 20, 30);
          t(`Difficulty ${d} (${DIFF_NAMES[d]}) - ${touch ? 'tap here' : 'press 1-3'} to switch`, 10, 58, 12);
          if (!list) t(board.status[d] === 'error' ? "Couldn't reach the leaderboard." : 'Loading...', 20, 90, 14);
          else if (!list.length) t('No scores yet. Be the first!', 20, 90, 14);
          else list.slice(0, 10).forEach((row, i) => { t(`${i + 1}. ${row.name}`, 20, 84 + i * 16, 14, false, 170); t(String(row.score), 210, 84 + i * 16, 14); });
          t(`Playing as ${playerName || '(no name yet)'} - ${touch ? 'tap here' : 'press N'} to change`, 10, 258, 11);
          t(touch ? '(Tap anywhere else to return to the menu)' : '(Press 5 to return to the menu)', 10, 274, 11);
          break;
        }
        case 'quit':
          t('This program is now closed.', 5, 100, 14);
          t('>_> Seriously. It doesn\'t exist.', 5, 115, 14);
          t('You might want to click on the X though.', 5, 130, 14);
          if (touch) t('(Or tap to come back)', 5, 160, 11);
          break;
        case 'play': case 'dying':
          ctx.save();
          this.drawWall();
          ctx.fillRect(0, 20, SIZE, 1); // the thin line under the ceiling
          drawCaveBreaches();
          drawSantaFlybys(blend);
          drawNutcrackerStrike(strike);
          const ball = godMode ? getClassicGodSprites().ball : img.ball;
          ctx.drawImage(ball, view.x, view.y);
          for (let i = 0; i < ICE_COUNT; i++) {
            if (view.ice[i] >= 0) ctx.drawImage(img.ice, iceXs[i], view.ice[i]);
          }
          ctx.restore();
          t(`Score: ${score}`, 20, 40, 18, true);
          break;
      }
    },
  };

  function draw(time, blend) {
    // blend between the last two game steps so motion looks smooth at any frame rate
    const a = screen === 'play' ? blend : 1;
    view.x = prevX + (iX - prevX) * a;
    view.y = prevY + (iY - prevY) * a;
    for (let i = 0; i < ICE_COUNT; i++) {
      const p = prevIce[i] ?? iceYs[i];
      view.ice[i] = iceYs[i] < p ? iceYs[i] : p + (iceYs[i] - p) * a; // recycled icicles jump straight back up
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.textAlign = 'left';
    const strike = nutcrackerView(a);
    if (screen === 'splash') {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.drawImage(img.ygglogo, -3, 70);
    } else if (classic) {
      old.draw(strike, a);
    } else {
      art.draw(time, strike, a);
    }
    drawGodModeStatus();
  }

  // ---- main loop (fixed timestep so speed matches on any monitor) -------
  let last = 0, accGame = 0, accFx = 0;
  function frame(now) {
    const dt = Math.min(now - last, 250);
    last = now;
    if (screen === 'play') {
      accGame += dt;
      while (accGame >= GAME_TICK_MS && screen === 'play') {
        accGame -= GAME_TICK_MS;
        stepGame();
        tapped.clear();
      }
    } else accGame = 0;
    accFx += dt;
    while (accFx >= FX_TICK_MS) {
      accFx -= FX_TICK_MS;
      if (screen === 'splash' || screen === 'dying') {
        screenTimer -= FX_TICK_MS;
        if (screenTimer <= 0) {
          const died = screen === 'dying';
          if (died) resetIce();
          goMenu();
          if (died) gameOver();
        }
      }
      fx.tick();
    }
    draw(now / 1000, accGame / GAME_TICK_MS);
    requestAnimationFrame(frame);
  }

  function start() {
    modeLabel();
    window.addEventListener('resize', resize);
    resize();
    resetBall();
    resetIce();
    screenTimer = 3000; // splash logo for 3 seconds, like Pause(3000)
    canvas.focus();
    requestAnimationFrame((t) => { last = t; requestAnimationFrame(frame); });
  }
})();
