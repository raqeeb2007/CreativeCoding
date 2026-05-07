// different effects selected by keys pressed from 1 to 3:
// 1 = Negative colored black hole effecr1
// 2 = white hole effect
// 3 = tornado effect

//all variables
let particles = [];
let mode = 1;

const NUM = 900;
const RADIUS = 140;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  // particle grid
  let spacing = 30;

  for (let y = spacing; y < height; y += spacing) {
    for (let x = spacing; x < width; x += spacing) {

      particles.push({
        baseX: x,
        baseY: y,

        x: x,
        y: y,

        size: random(6, 14),

        r: random(50, 255),
        g: random(50, 255),
        b: random(50, 255),

        offset: random(TWO_PI)
      });
    }
  }
}

function draw() {
  background(10);

  for (let p of particles) {

    // returns to original location
    p.x = lerp(p.x, p.baseX, 0.08);
    p.y = lerp(p.y, p.baseY, 0.08);

    let d = dist(mouseX, mouseY, p.x, p.y);

    // black hole/negative colors effect
    if (mode === 1) {

      let r = p.r;
      let g = p.g;
      let b = p.b;

      if (d < RADIUS) {

        // smooth transition
        let amt = map(d, 0, RADIUS, 1, 0);

        r = lerp(r, 255 - r, amt);
        g = lerp(g, 255 - g, amt);
        b = lerp(b, 255 - b, amt);

        
        p.x += random(-1.5, 1.5);
        p.y += random(-1.5, 1.5);
      }

      fill(r, g, b);
    }

    // white hole effect
    else if (mode === 2) {

      if (d < RADIUS) {

        let angle = atan2(p.y - mouseY, p.x - mouseX);

        let force = map(d, 0, RADIUS, 12, 0);

        p.x += cos(angle) * force;
        p.y += sin(angle) * force;
      }

      fill(p.r, p.g, p.b);
    }

    // tornado effect
    else if (mode === 3) {

      if (d < RADIUS) {

        let angle = atan2(p.y - mouseY, p.x - mouseX);

        let swirl = map(d, 0, RADIUS, 10, 0);

        // perpendicular movement creates orbiting
        p.x += cos(angle + HALF_PI) * swirl;
        p.y += sin(angle + HALF_PI) * swirl;

        // slight inward pull
        p.x += cos(angle + PI) * 1.2;
        p.y += sin(angle + PI) * 1.2;
      }

      fill(p.r, p.g, p.b);
    }

    ellipse(p.x, p.y, p.size);
  }

  drawUI();
}

// ui for instructions in the top left

function drawUI() {

  fill(255);
  textSize(18);
  textAlign(LEFT);

  text("Press 1, 2, 3 to switch modes", 20, 35);

  let modeName = "";

  if (mode === 1) modeName = "1 — Negative black hole ";
  if (mode === 2) modeName = "2 — White hole";
  if (mode === 3) modeName = "3 — Tornado";

  text("Current Mode: " + modeName, 20, 65);
}

// key presses to switch between the 3 modes

function keyPressed() {

  if (key === '1') {
    mode = 1;
  }

  if (key === '2') {
    mode = 2;
  }

  if (key === '3') {
    mode = 3;
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}