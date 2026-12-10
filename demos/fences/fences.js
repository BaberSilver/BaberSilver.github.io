// JavaScript port of State, evaluate and minimax from Fences_game.py.
const BLUE = 1, RED = 2, MARGIN = 40;
const $ = (id) => document.getElementById(id);
const canvas = $("game");
const ctx = canvas.getContext("2d");
let N, edges, edgeAt, nodes, turn, over, hover = -1, timer;

// Builds the edge list once per board size. nodes[i] = [[neighbour, edge], ...]
function build(n) {
  const list = [];
  const adj = Array.from({ length: n * n }, () => []);
  const add = (r, c, r2, c2) => {
    const a = r * n + c, b = r2 * n + c2, e = list.length;
    list.push({ r, c, r2, c2 });
    adj[a].push([b, e]);
    adj[b].push([a, e]);
  };
  for (let r = 0; r < n; r++) for (let c = 0; c < n - 1; c++) add(r, c, r, c + 1);
  for (let r = 0; r < n - 1; r++) for (let c = 0; c < n; c++) add(r, c, r + 1, c);
  return [list, adj];
}

// Fewest empty edges `player` still needs to connect their two sides (0 = won, 100 = blocked).
function distance(board, player) {
  const dist = new Array(N * N).fill(Infinity);
  const queue = [];
  for (let i = 0; i < N; i++) {
    const start = player === BLUE ? i * N : i;
    dist[start] = 0;
    queue.push(start);
  }
  while (queue.length) {
    const node = queue.shift();
    if ((player === BLUE ? node % N : Math.floor(node / N)) === N - 1) return dist[node];
    for (const [next, e] of nodes[node]) {
      if (board[e] && board[e] !== player) continue;
      const d = dist[node] + (board[e] ? 0 : 1);
      if (d >= dist[next]) continue;
      dist[next] = d;
      if (board[e]) queue.unshift(next);
      else queue.push(next);
    }
  }
  return 100;
}

const wins = (board, player) => distance(board, player) === 0;

function evaluate(board) {
  const blue = distance(board, BLUE), red = distance(board, RED);
  if (red === 0) return 1000;
  if (blue === 0) return -1000;
  return blue - red;
}

// Moves nearest the centre are tried first, which helps alpha-beta cut more branches.
function orderedMoves() {
  const score = (e) => Math.abs(edges[e].r - N / 2) + Math.abs(edges[e].c - N / 2);
  return edges.map((_, i) => i).sort((a, b) => score(a) - score(b));
}

function minimax(board, order, depth, alpha, beta, maximizing) {
  const score = evaluate(board);
  // Adding the remaining depth makes the computer win quickly and lose as late as possible.
  if (Math.abs(score) === 1000) return [score + Math.sign(score) * depth, -1];
  if (depth === 0) return [score, -1];
  let value = maximizing ? -Infinity : Infinity;
  let best = -1;
  for (const e of order) {
    if (board[e]) continue;
    board[e] = maximizing ? RED : BLUE;
    const [result] = minimax(board, order, depth - 1, alpha, beta, !maximizing);
    board[e] = 0;
    if (maximizing ? result > value : result < value) { value = result; best = e; }
    if (maximizing) alpha = Math.max(alpha, value);
    else beta = Math.min(beta, value);
    if (beta <= alpha) break;
  }
  return best === -1 ? [evaluate(board), -1] : [value, best];
}

let board;

function newGame() {
  clearTimeout(timer);
  N = Number($("size").value);
  [edges, nodes] = build(N);
  board = new Array(edges.length).fill(0);
  turn = BLUE; over = false; hover = -1;
  $("message").textContent = "Your turn";
  render();
}

function place(e, player) {
  board[e] = player;
  if (wins(board, player)) {
    over = true;
    $("message").textContent = player === BLUE ? "You win!" : "The computer wins!";
  } else if (board.every(Boolean)) {
    over = true;
    $("message").textContent = "Draw!";
  } else {
    turn = player === BLUE ? RED : BLUE;
    $("message").textContent = turn === BLUE ? "Your turn" : "Computer thinking...";
  }
  render();
}

function computerMove() {
  const depth = N === 3 ? 6 : N === 5 ? 4 : 2;
  const [, move] = minimax(board, orderedMoves(), depth, -Infinity, Infinity, true);
  place(move, RED);
}

const point = (r, c) => {
  const cell = (canvas.width - 2 * MARGIN) / (N - 1);
  return [MARGIN + c * cell, MARGIN + r * cell];
};

function nearestEdge(event) {
  const box = canvas.getBoundingClientRect();
  const x = ((event.clientX - box.left) * canvas.width) / box.width;
  const y = ((event.clientY - box.top) * canvas.height) / box.height;
  let best = -1;
  let bestDistance = (canvas.width - 2 * MARGIN) / (N - 1) / 2;
  edges.forEach((edge, i) => {
    const [x1, y1] = point(edge.r, edge.c), [x2, y2] = point(edge.r2, edge.c2);
    const d = Math.hypot(x - (x1 + x2) / 2, y - (y1 + y2) / 2);
    if (d < bestDistance) { best = i; bestDistance = d; }
  });
  return best;
}

function render() {
  ctx.fillStyle = "#f5f0e6";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  edges.forEach((edge, i) => {
    const hovering = i === hover && !board[i] && !over && turn === BLUE;
    ctx.strokeStyle = board[i] === BLUE ? "#1e64dc" : board[i] === RED ? "#d22828" : hovering ? "#a0c8ff" : "#c8c3b9";
    ctx.lineWidth = board[i] || hovering ? 6 : 2;
    ctx.beginPath();
    ctx.moveTo(...point(edge.r, edge.c));
    ctx.lineTo(...point(edge.r2, edge.c2));
    ctx.stroke();
  });
  ctx.fillStyle = "#282828";
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      ctx.beginPath();
      ctx.arc(...point(r, c), 7, 0, Math.PI * 2);
      ctx.fill();
    }
}

canvas.onmousemove = (e) => { hover = nearestEdge(e); render(); };
canvas.onclick = (event) => {
  const e = nearestEdge(event);
  if (over || turn !== BLUE || e < 0 || board[e]) return;
  place(e, BLUE);
  if (!over) timer = setTimeout(computerMove, 60); // let the screen update first
};
$("new").onclick = newGame;
$("size").onchange = newGame;
newGame();
