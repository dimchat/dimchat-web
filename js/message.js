const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const buttons = document.querySelectorAll('[data-stage]');
const stages = document.querySelectorAll('.stage');

function draw(stage) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const mint = '#6effd5';
  const white = '#f6fbff';
  const center = 240;
  for (const x of [165, 935]) {
    const active = x === [165, 0, 935][stage];
    ctx.strokeStyle = active ? mint : '#779bb7';
    ctx.lineWidth = 2;
    for (const radius of [58, 83, 110]) {
      ctx.globalAlpha = 58 / radius;
      ctx.beginPath();
      ctx.arc(x, center, radius, 0, 2 * Math.PI);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = active ? mint : white;
    ctx.beginPath();
    ctx.arc(x, center, 14, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.strokeStyle = stage === 1 ? mint : '#779bb7';
  ctx.setLineDash([8, 12]);
  ctx.beginPath();
  ctx.moveTo(275, center);
  ctx.lineTo(825, center);
  ctx.stroke();
  ctx.setLineDash([]);
  const x = [340, 550, 760][stage];
  ctx.fillStyle = '#10263a';
  ctx.strokeStyle = mint;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(x - 54, center - 38, 108, 76, 8);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 52, center - 33);
  ctx.lineTo(x, center + 4);
  ctx.lineTo(x + 52, center - 33);
  ctx.stroke();
  if (stage === 1) {
    ctx.fillStyle = mint;
    ctx.fillRect(x - 22, center - 2, 44, 34);
    ctx.beginPath();
    ctx.arc(x, center - 2, 14, Math.PI, 2 * Math.PI);
    ctx.stroke();
  }
}

function select(stage) {
  buttons.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === stage));
    stages[index].hidden = index !== stage;
  });
  draw(stage);
}

if (ctx && ctx.roundRect) {
  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
  select(0);
  document.querySelector('.steps').hidden = false;
}
