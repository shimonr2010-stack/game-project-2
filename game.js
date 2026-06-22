import { setupCanvas, loop, keys, randInt } from '../../shared/utils.js';

const CELL = 20, COLS = 20, ROWS = 20;
const { canvas, ctx } = setupCanvas(COLS * CELL, ROWS * CELL);
const k = keys();
let snake, dir, nextDir, food, score, dead;

function reset() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir = { x: 1, y: 0 };
  nextDir = { ...dir };
  score = 0;
  dead = false;
  spawnFood();
  document.getElementById('hud').textContent = 'Score: 0';
}
function spawnFood() {
  do { food = { x: randInt(0, COLS - 1), y: randInt(0, ROWS - 1) }; }
  while (snake.some(s => s.x === food.x && s.y === food.y));
}
function tick() {
  if (dead) return;
  if (k.has('ArrowUp') || k.has('KeyW')) if (dir.y === 0) nextDir = { x: 0, y: -1 };
  if (k.has('ArrowDown') || k.has('KeyS')) if (dir.y === 0) nextDir = { x: 0, y: 1 };
  if (k.has('ArrowLeft') || k.has('KeyA')) if (dir.x === 0) nextDir = { x: -1, y: 0 };
  if (k.has('ArrowRight') || k.has('KeyD')) if (dir.x === 0) nextDir = { x: 1, y: 0 };
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
  if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS || snake.some(s => s.x === head.x && s.y === head.y)) {
    dead = true; return;
  }
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score++;
    document.getElementById('hud').textContent = 'Score: ' + score;
    spawnFood();
  } else snake.pop();
}
let acc = 0;
loop((dt) => {
  acc += dt;
  if (acc > 0.12) { acc = 0; tick(); }
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#22c55e';
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? '#4ade80' : '#22c55e';
    ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
  });
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);
  if (dead) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over — R to restart', canvas.width / 2, canvas.height / 2);
  }
});
document.getElementById('restart').onclick = reset;
window.addEventListener('keydown', e => { if (e.code === 'KeyR') reset(); });
reset();
