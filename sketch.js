// sketch3D.js — Visualizzazione cartesiana 3D del movimento del drone
// Asse X = x_pos, Asse Y = y_pos, Asse Z = z_pos
// Ruotabile con il mouse o trackpad (orbitControl)

let table;
let legendLayer; // livello 2D per la legenda

function preload() {
  table = loadTable('drone_alfa_data.csv', 'csv', 'header');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  frameRate(60);
  textFont('Helvetica');

  // 🔹 livello 2D fisso per la legenda
  legendLayer = createGraphics(windowWidth, windowHeight);
  drawLegend2D(); 
}

function draw() {
  background(1);
  orbitControl();
  lights();

  // --- Disegna gli assi cartesiani --- //
  drawAxes(400);

  if (!table || table.getRowCount() === 0) {
    fill(255);
    textAlign(CENTER);
    text('Caricamento dataset...', 0, 0);
    return;
  }

  let n = table.getRowCount();

  let xVals = table.getColumn('x_pos').map(Number);
  let yVals = table.getColumn('y_pos').map(Number);
  let zVals = table.getColumn('z_pos').map(Number);

  let xMin = min(xVals), xMax = max(xVals);
  let yMin = min(yVals), yMax = max(yVals);
  let zMin = min(zVals), zMax = max(zVals);

  // --- Traiettoria del drone --- //
  noFill();
  stroke(100, 180, 255);
  strokeWeight(2);
  beginShape();
  for (let i = 0; i < n; i++) {
    let x = map(xVals[i], xMin, xMax, -200, 200);
    let y = map(yVals[i], yMin, yMax, 200, -200);
    let z = map(zVals[i], zMin, zMax, -200, 200);
    vertex(x, y, z);
  }
  endShape();

  // --- Drone stilizzato al posto del punto giallo --- //
  let idx = frameCount % n;
  let x = map(xVals[idx], xMin, xMax, -200, 200);
  let y = map(yVals[idx], yMin, yMax, 200, -200);
  let z = map(zVals[idx], zMin, zMax, -200, 200);

  drawDrone(x, y, z);

  // --- Disegna la legenda 2D sopra al canvas --- //
  resetMatrix();
  image(legendLayer, -width / 2, -height / 2);
}

// --- Funzione per disegnare assi cartesiani --- //
function drawAxes(len) {
  strokeWeight(2);
  stroke(255, 80, 80);
  line(-len, 0, 0, len, 0, 0);
  stroke(80, 255, 80);
  line(0, -len, 0, 0, len, 0);
  stroke(80, 120, 255);
  line(0, 0, -len, 0, 0, len);
}

// --- Drone stilizzato --- //
function drawDrone(x, y, z) {
  push();
  translate(x, y, z);
  // corpo
  fill(255, 400, 30);
  noStroke();
  box(20, 8, 20);

  // eliche (4 piccole sfere)
  fill(255);
  let arm = 10;
  for (let dx = -1; dx <= 1; dx += 2) {
    for (let dz = -1; dz <= 1; dz += 2) {
      push();
      translate(dx * arm, 0, dz * arm);
      sphere(4);
      pop();
    }
  }
  pop();
}

// --- Disegna la legenda nel livello 2D --- //
function drawLegend2D() {
  legendLayer.clear();
  legendLayer.textFont('Helvetica');
  legendLayer.textAlign(LEFT, CENTER);
  legendLayer.textSize(15);

  let startX = 40;
  let startY = legendLayer.height / 2 - 60;
  let spacing = 25;

  legendLayer.fill(255, 80, 80);
  legendLayer.text("Movimento Orizzontale", startX, startY + spacing);

  legendLayer.fill(80, 255, 80);
  legendLayer.text("Quota", startX, startY + spacing * 2);

  legendLayer.fill(80, 120, 255);
  legendLayer.text("Avanzamento", startX, startY + spacing * 3);

  legendLayer.fill(255);
  legendLayer.text("drone_alfa", startX, startY + spacing * 4);
}