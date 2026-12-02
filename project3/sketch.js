function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
for (let x = 25; x < windowWidth; x += 50) {
  for (let y = 25; y < windowHeight; y += 50) {
    noStroke();
    fill(0);
    circle(x,y,35);
    fill(mouseX/4,mouseY/4,255)
  circle(x, y, 15);
}
}
}