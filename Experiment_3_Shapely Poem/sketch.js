// all variables (including the main poem)
let poemLines = [
  "A single point",
  "becomes a line.",
  "",
  "Lines become shapes.",
  "",
  "And from small things,",
  "something greater",
  "is created."
];

let words = [];
let currentWord = 0;
let particles = [];
let timer = 0;
let interval = 60;

function setup() {

  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);

  // using poppins from index.html
  textFont("Poppins", "sans-serif");

  // turns the text into an array
  for (let line of poemLines) {
    let split = line.split(" ");
    for (let w of split) {
      if (w !== "") {
        words.push(w);
      }
    }
    // this is for line breaking
    words.push("\n");
  }
}
// main drawing function
function draw() {
  // cool little trial  effect
  background(5, 8, 18, 35);

  drawParticles();

  revealWords();

  drawText();
}

//this function is for the particles 
function drawParticles() {

  for (let p of particles) {

    
    p.x += p.vx;
    p.y += p.vy;

    p.vx *= 0.99;
    p.vy *= 0.99;

    noStroke();

    fill(p.r, p.g, p.b, p.a);

    // randomsies shapes drawn
    if (p.type === 0) {

      ellipse(p.x, p.y, p.s);
    }

    if (p.type === 1) {

      rect(p.x, p.y, p.s, p.s);
    }

    if (p.type === 2) {

      triangle(
        p.x, p.y - p.s,
        p.x - p.s, p.y + p.s,
        p.x + p.s, p.y + p.s
      );
    }
  }
}

// this function "reveals words" one by one  as per the requirement for experiment 3
function revealWords() {

  timer++;

  if (timer > interval && currentWord < words.length) {

    timer = 0;

    let w = words[currentWord];

    // this lets more and more shapes appear as the words appear
    if (w !== "\n") {

      spawnBurst();
    }

    currentWord++;
  }
}
//bursts the particles all over
function spawnBurst() {

  for (let i = 0; i < 10; i++) {

    particles.push({

      x: random(width),
      y: random(height),

      vx: random(-1.2, 1.2),
      vy: random(-1.2, 1.2),

      s: random(6, 18),

      r: random(180, 255),
      g: random(200, 240),
      b: 255,

      a: random(90, 160),

      type: floor(random(3))
    });
  }
}
// actual functiom to display the text onto the preview
function drawText() {

  let shown = words.slice(0, currentWord);
  let lines = [];
  let temp = "";

  
  for (let w of shown) {

    if (w === "\n") {

      lines.push(temp);

      temp = "";
    }

    else {

      temp += w + " ";
    }
  }

  lines.push(temp);

  // positions text vertically so it appears below it each time
  let startY = height / 2 - lines.length * 30;

  for (let i = 0; i < lines.length; i++) {
    let y = startY + i * 60;

//cool glow/shadow effect
    noStroke();

    fill(0, 0, 0, 100);

    textSize(41);

    text(lines[i], width / 2 + 3, y + 3);
    
//border for text to make it easier to read
    stroke(5, 8, 18);

    strokeWeight(5);
    
//main text
    fill(255);

    textSize(40);

    text(lines[i], width / 2, y);

    noStroke();
  }
}

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);
}