let pressureValue = 0; // store pressure
let canvas;            // reference to canvas

function setup() {
  canvas = createCanvas(800, 500);
  background(240);

  // attach pressure listener to canvas element
  canvas.elt.addEventListener("pointermove", readPressure);

  noStroke();
}

function draw() {
  // draw only when mouse/pen is pressed inside canvas
  if (
    mouseIsPressed &&
    mouseX >= 0 && mouseX <= width &&
    mouseY >= 0 && mouseY <= height
  ) {
    let size = map(pressureValue, 0, 1, 5, 50);   // pressure → brush size
    let alpha = map(pressureValue, 0, 1, 30, 200); // pressure → opacity

    // color variation
    let r = random(100, 200);
    let g = random(50, 180);
    let b = random(150, 255);

    fill(r, g, b, alpha);
    ellipse(mouseX, mouseY, size, size);
  }
}

// read pen pressure from pointer event
function readPressure(e) {
  pressureValue = e.pressure; // value between 0.0 and 1.0
}
