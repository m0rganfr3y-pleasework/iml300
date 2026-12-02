let w;
let h;
let Love;
let fft;

async function setup() {
  Love = await loadSound("Anybody_Can_Find_Love.mp3");
  let w = windowWidth;
  let h = windowHeight; 
  createCanvas(w, h);
  fft = new p5.FFT();
  Love.connect(fft);
  amp = new p5.Amplitude();
  Love.connect(amp);
  Love.play();
}

function draw() {
  let song = fft.analyze();
  let loud = amp.getLevel();
  background(0);
  fill(0);
  for (let x = 50; x < width; x += 50) {
    for (let y = height*song[0]*90; y < height; y += 50) {
      fill(171, 171, 254);
      noStroke();
        rect(x+random(-50,50), y+random(-50,50), loud*500); 
    }
    
  }}