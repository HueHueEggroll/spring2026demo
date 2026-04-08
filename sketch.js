function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent('project');
  background(220);
}

function draw() {
  fill(0, 0, 255);
  ellipse(mouseX, mouseY, 50)
}
