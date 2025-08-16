const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
let dragon = [];

// Ajdarho uzunligi
for (let i = 0; i < 100; i++) {
  dragon.push({ x: mouse.x, y: mouse.y });
}

// Ekran o‘lchami o‘zgarganda canvasni moslashtirish
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Sichqoncha harakati
window.addEventListener('mousemove', function (e) {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function drawLine(x1, y1, x2, y2, alpha) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = `rgba(0, 255, 0, ${alpha})`;
  ctx.lineWidth = 6;
  ctx.shadowColor = 'lime';
  ctx.shadowBlur = 15;
  ctx.stroke();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bosh qismi kursorga yaqinlashadi
  dragon[0].x += (mouse.x - dragon[0].x) * 0.2;
  dragon[0].y += (mouse.y - dragon[0].y) * 0.2;

  // Qolgan qismlar oldingisiga ergashadi
  for (let i = 1; i < dragon.length; i++) {
    dragon[i].x += (dragon[i - 1].x - dragon[i].x) * 0.3;
    dragon[i].y += (dragon[i - 1].y - dragon[i].y) * 0.3;
  }

  // Chiziqcha chizish
  for (let i = 0; i < dragon.length - 1; i++) {
    const alpha = 1 - i / dragon.length; // So‘nib boruvchi chiziq
    drawLine(dragon[i].x, dragon[i].y, dragon[i + 1].x, dragon[i + 1].y, alpha);
  }

  requestAnimationFrame(animate);
}

animate();
