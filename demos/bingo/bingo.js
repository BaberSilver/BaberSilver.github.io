// JavaScript port of src/core (Board, Game, ComputerPlayer) from Bingo_Game.
const $ = (id) => document.getElementById(id);
let game;
let timer;

function shuffled(n) {
  const a = Array.from({ length: n * n }, (_, i) => i + 1);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Every row, column and both diagonals, as lists of cell indexes.
function linesOf(n) {
  const range = [...Array(n).keys()];
  return [
    ...range.map((r) => range.map((c) => r * n + c)),
    ...range.map((c) => range.map((r) => r * n + c)),
    range.map((i) => i * n + i),
    range.map((i) => i * n + (n - 1 - i)),
  ];
}

const completed = (card) => game.lines.filter((line) => line.every((i) => game.picked.has(card[i])));
const hasWon = (card) => completed(card).length >= game.n;

function newGame() {
  clearTimeout(timer);
  const n = Number($("size").value);
  game = {
    n,
    level: $("level").value,
    lines: linesOf(n),
    cards: [shuffled(n), shuffled(n)],
    picked: new Set(),
    turn: Math.random() < 0.5 ? 0 : 1,
    winner: null,
  };
  draw();
  maybeComputer();
}

function pick(number) {
  if (game.winner !== null || game.picked.has(number)) return;
  game.picked.add(number);
  const mover = game.turn;
  // The player who made the pick wins ties.
  if (hasWon(game.cards[mover])) game.winner = mover;
  else if (hasWon(game.cards[1 - mover])) game.winner = 1 - mover;
  else game.turn = 1 - mover;
  draw();
  maybeComputer();
}

const isComputerTurn = () => game.level !== "human" && game.turn === 1 && game.winner === null;

function maybeComputer() {
  if (isComputerTurn()) timer = setTimeout(() => pick(computerChoice()), 600);
}

// How much crossing out `number` advances a card, and how many lines it completes.
function effect(card, number) {
  const cell = card.indexOf(number);
  let progress = 0;
  let finished = 0;
  for (const line of game.lines) {
    if (!line.includes(cell)) continue;
    const marked = line.filter((i) => game.picked.has(card[i])).length;
    progress += (marked + 1) ** 2;
    if (marked === game.n - 1) finished++;
  }
  return { progress, finished };
}

function computerChoice() {
  const [theirs, mine] = game.cards;
  const open = mine.filter((x) => !game.picked.has(x));
  const random = (list) => list[Math.floor(Math.random() * list.length)];
  if (game.level === "easy") return random(open);

  const defense = game.level === "hard" ? 0.6 : 0;
  const myDone = completed(mine).length;
  const theirDone = completed(theirs).length;
  let best = [];
  let bestScore = -Infinity;
  for (const number of open) {
    const a = effect(mine, number);
    const b = effect(theirs, number);
    let score = a.progress - defense * b.progress;
    if (myDone + a.finished >= game.n) score += 1e6;
    else if (theirDone + b.finished >= game.n) score -= 1e6;
    if (score > bestScore) { bestScore = score; best = [number]; }
    else if (score === bestScore) best.push(number);
  }
  return random(best);
}

function draw() {
  const vsComputer = game.level !== "human";
  const names = vsComputer ? ["You", "Computer"] : ["Player 1", "Player 2"];
  $("message").textContent = game.winner !== null
    ? (vsComputer && game.winner === 0 ? "You win!" : `${names[game.winner]} wins!`)
    : (vsComputer && game.turn === 0 ? "Your turn" : `${names[game.turn]}'s turn`);

  $("boards").replaceChildren(...game.cards.map((card, player) => {
    const done = new Set(completed(card).flat());
    const hidden = vsComputer && player === 1 && game.winner === null;
    const box = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = `${names[player]} (${completed(card).length}/${game.n} lines)`;
    const grid = document.createElement("div");
    grid.className = "bingo-grid";
    grid.style.gridTemplateColumns = `repeat(${game.n}, auto)`;
    card.forEach((number, i) => {
      const cell = document.createElement("button");
      const marked = game.picked.has(number);
      cell.textContent = hidden && !marked ? "?" : number;
      cell.className = done.has(i) ? "line" : marked ? "marked" : "";
      cell.disabled = marked || game.winner !== null || player !== game.turn || isComputerTurn();
      cell.onclick = () => pick(number);
      grid.append(cell);
    });
    box.append(title, grid);
    return box;
  }));
}

$("new").onclick = newGame;
$("size").onchange = newGame;
$("level").onchange = newGame;
newGame();
