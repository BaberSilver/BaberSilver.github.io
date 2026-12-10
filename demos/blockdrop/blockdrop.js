// JavaScript port of Board, Piece, PieceBag, Match and Score from Block_Drop.
const ROWS = 20, COLS = 10, CELL = 28;
const SHAPES = [
  "0000111100000000", // I
  "0000011001100000", // O
  "0000010011100000", // T
  "0000011011000000", // S
  "0000110001100000", // Z
  "0000100011100000", // J
  "0000001011100000", // L
];
const COLORS = ["#00dcff", "#ffdc00", "#b450ff", "#3cdc5a", "#f03c46", "#3c6eff", "#ff961e"]; // "Neon" theme

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
let board, current, next, held, canHold, bag, points, lines, state = "ready", lastFall = 0;

const makePiece = (type) => ({ type, cells: [...SHAPES[type - 1]].map(Number), x: 3, y: -1 });
const level = () => 1 + Math.floor(lines / 10);
const fallDelay = () => Math.max(100, 500 - (level() - 1) * 40);

// All seven shapes are dealt before any of them repeats.
function draw7() {
  if (!bag.length) {
    bag = [1, 2, 3, 4, 5, 6, 7];
    for (let i = 6; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  }
  return bag.pop();
}

function cellsOf(p) {
  const out = [];
  p.cells.forEach((filled, i) => { if (filled) out.push([p.x + (i % 4), p.y + Math.floor(i / 4)]); });
  return out;
}

const collides = (p) => cellsOf(p).some(([x, y]) => x < 0 || x >= COLS || y >= ROWS || (y >= 0 && board[y][x]));

function tryMove(dx, dy) {
  const moved = { ...current, x: current.x + dx, y: current.y + dy };
  if (collides(moved)) return false;
  current = moved;
  return true;
}

function rotate() {
  const size = current.type <= 2 ? 4 : 3; // I and O use the full grid
  const cells = [...current.cells];
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) cells[r * 4 + c] = current.cells[(size - 1 - c) * 4 + r];
  for (const kick of [0, -1, 1, -2, 2]) {
    const candidate = { ...current, cells, x: current.x + kick };
    if (!collides(candidate)) { current = candidate; return; }
  }
}

function dropped() {
  const p = { ...current };
  while (!collides({ ...p, y: p.y + 1 })) p.y++;
  return p;
}

function enter(piece) {
  current = piece;
  if (collides(current)) state = "over";
}

function spawn() {
  const incoming = next;
  next = makePiece(draw7());
  canHold = true;
  enter(incoming);
}

function lock() {
  let inside = true;
  for (const [x, y] of cellsOf(current)) {
    if (y < 0) inside = false;
    else board[y][x] = current.type;
  }
  if (!inside) { state = "over"; return; }

  const kept = board.filter((row) => row.some((v) => !v));
  const cleared = ROWS - kept.length;
  points += [0, 100, 300, 500, 800][cleared] * level();
  lines += cleared;
  board = [...Array.from({ length: cleared }, () => Array(COLS).fill(0)), ...kept];
  spawn();
}

function stepDown() {
  if (!tryMove(0, 1)) lock();
  lastFall = performance.now();
}

function hold() {
  if (!canHold) return;
  const released = held;
  held = current.type;
  if (released) enter(makePiece(released));
  else spawn();
  canHold = false;
}

function start() {
  board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  bag = []; held = 0; points = 0; lines = 0; state = "playing";
  next = makePiece(draw7());
  spawn();
  lastFall = performance.now();
}

function press(key) {
  if (key === "Enter" && state !== "playing") return start();
  if (key === "KeyP" && (state === "playing" || state === "paused")) {
    state = state === "playing" ? "paused" : "playing";
    lastFall = performance.now();
    return;
  }
  if (state !== "playing") return;
  if (key === "ArrowLeft") tryMove(-1, 0);
  else if (key === "ArrowRight") tryMove(1, 0);
  else if (key === "ArrowUp") rotate();
  else if (key === "ArrowDown") stepDown();
  else if (key === "Space") { current = dropped(); lock(); lastFall = performance.now(); }
  else if (key === "KeyC") hold();
}

function square(x, y, size, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x + 1, y + 1, size - 2, size - 2);
}

function preview(label, type, top) {
  ctx.fillStyle = "#fff";
  ctx.fillText(label, 340, top);
  if (!type) return;
  makePiece(type).cells.forEach((v, i) => {
    if (v) square(340 + (i % 4) * 22, top + 6 + Math.floor(i / 4) * 22, 22, COLORS[type - 1]);
  });
}

function render() {
  ctx.fillStyle = "#0c0c18";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = "bold 16px system-ui, sans-serif";
  ctx.textAlign = "left";

  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++)
      square(20 + x * CELL, y * CELL, CELL, board && board[y][x] ? COLORS[board[y][x] - 1] : "#1c1e30");

  if (board) {
    const drawPiece = (p, color) => cellsOf(p).forEach(([x, y]) => { if (y >= 0) square(20 + x * CELL, y * CELL, CELL, color); });
    if (state !== "over") {
      drawPiece(dropped(), "rgba(255,255,255,.18)");
      drawPiece(current, COLORS[current.type - 1]);
    }
    preview("NEXT", next.type, 30);
    preview("HOLD", held, 160);
    ctx.fillStyle = "#fff";
    [`SCORE  ${points}`, `LINES  ${lines}`, `LEVEL  ${level()}`].forEach((t, i) => ctx.fillText(t, 340, 300 + i * 28));
  }

  const overlay = { ready: "PRESS START", paused: "PAUSED", over: "GAME OVER" }[state];
  if (overlay) {
    ctx.fillStyle = "rgba(0,0,0,.7)";
    ctx.fillRect(20, 230, COLS * CELL, 80);
    ctx.fillStyle = "#00dcff";
    ctx.textAlign = "center";
    ctx.font = "bold 26px system-ui, sans-serif";
    ctx.fillText(overlay, 20 + (COLS * CELL) / 2, 279);
  }
}

function frame(now) {
  if (state === "playing" && now - lastFall >= fallDelay()) stepDown();
  render();
  requestAnimationFrame(frame);
}

const GAME_KEYS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "KeyC", "KeyP", "Enter"];
addEventListener("keydown", (e) => {
  if (!GAME_KEYS.includes(e.code)) return;
  e.preventDefault(); // stop the page scrolling
  press(e.code);
});
document.getElementById("start").onclick = (e) => { start(); e.target.blur(); };
document.querySelectorAll("[data-key]").forEach((b) => { b.onclick = () => { press(b.dataset.key); b.blur(); }; });
requestAnimationFrame(frame);
