let vietnamShape;
let grains = [];
const grainSize = 3;

function preload() {
  vietnamShape = loadImage('../map.svg');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  buildGrains();
}

function buildGrains() {
  grains = [];
  const stripWidth = max(150, width * 0.22);
  const leftPad = width * 0.08;
  const topPad = height * 0.12;
  const bottomPad = height * 0.88;

  for (let x = leftPad; x < leftPad + stripWidth; x += grainSize) {
    for (let y = topPad; y < bottomPad; y += grainSize) {
      grains.push({
        x,
        y,
        phase: random(TWO_PI),
        speed: random(0.25, 0.9),
        baseAlpha: random(24, 80)
      });
    }
  }
}

function draw() {
  background(255);

  for (let i = 0; i < grains.length; i++) {
    const g = grains[i];
    const n = noise(g.x * 0.01, g.y * 0.01, frameCount * 0.008 * g.speed);
    const alphaShift = map(sin(frameCount * 0.02 + g.phase) + n, -1, 2, -12, 18);
    const a = constrain(g.baseAlpha + alphaShift, 8, 110);
    fill(0, a);
    rect(g.x, g.y, grainSize, grainSize);
  }

  drawVietnamOnSide();
}

function drawVietnamOnSide() {
  if (!vietnamShape || vietnamShape.width === 0) return;

  const targetH = height * 0.72;
  const ratio = vietnamShape.width / vietnamShape.height;
  const targetW = targetH * ratio;
  const x = width * 0.78;
  const y = height * 0.5 + sin(frameCount * 0.012) * 4;

  push();
  imageMode(CENTER);
  tint(0, 235);
  image(vietnamShape, x, y, targetW, targetH);
  pop();

  stroke(0, 45);
  strokeWeight(1);
  line(width * 0.66, height * 0.14, width * 0.66, height * 0.86);
  noStroke();
}

function mousePressed() {
  for (let i = 0; i < grains.length; i++) {
    const g = grains[i];
    const d = dist(mouseX, mouseY, g.x, g.y);
    if (d < 90) g.baseAlpha = random(70, 125);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  buildGrains();
}
