// all variables
let currentPoints = [];
let targetPoints = [];
let trail = [];
let currentColor, targetColor;
let shapeType = 0; 
let lastMinute;
let lerpTime = 0;
let themeLerp = 0; 

//basic setup
function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 1);
  
  for (let i = 0; i < 60; i++) {
    currentPoints[i] = createVector(0, 0);
    targetPoints[i] = createVector(0, 0);
  }
  //setting shapes
  setShape(0); 
  for (let i = 0; i < 60; i++) {
    currentPoints[i].set(targetPoints[i].x, targetPoints[i].y);
  }

  currentColor = color(random(360), 70, 100);
  targetColor = currentColor;
  lastMinute = minute();
  lerpTime = map(second(), 0, 60, 0, 60);
}

function draw() {
  let targetTheme = (shapeType === 1 || shapeType === 3) ? 1 : 0;
  themeLerp = lerp(themeLerp, targetTheme, 0.05);
  
  let bgColor = map(themeLerp, 0, 1, 0, 100); 
  background(bgColor);
  
  let sc = second();
  let mn = minute();
  
// code that lets the cycle happen automatically every 60 seconds
  if (mn !== lastMinute) {
    shapeType = (shapeType + 1) % 4;
    setShape(shapeType);
    lastMinute = mn;
  }

  let timeTarget = map(sc + (millis() % 1000) / 1000, 0, 60, 0, 60);
  if (timeTarget < 1 && lerpTime > 58) {
    lerpTime = timeTarget;
  } else {
    lerpTime = lerp(lerpTime, timeTarget, 0.15);
  }

  if (frameCount % 60 === 0) targetColor = color(random(360), 70, 100);
  currentColor = lerpColor(currentColor, targetColor, 0.05);

  for (let i = 0; i < 60; i++) {
    currentPoints[i] = p5.Vector.lerp(currentPoints[i], targetPoints[i], 0.08);
  }

  let index = floor(lerpTime) % 60;
  let nextIndex = (index + 1) % 60;
  let segmentProgress = lerpTime % 1;
  let x = lerp(currentPoints[index].x, currentPoints[nextIndex].x, segmentProgress);
  let y = lerp(currentPoints[index].y, currentPoints[nextIndex].y, segmentProgress);

  trail.push({x: x, y: y, h: hue(currentColor)});
  if (trail.length > 60) trail.shift();

  translate(width / 2, height / 2);
  
  let skeletonStroke = map(themeLerp, 0, 1, 255, 0); 
  let skeletonAlpha = map(themeLerp, 0, 1, 0.15, 0.1); 
  stroke(skeletonStroke, skeletonAlpha);
  strokeWeight(1.5);
  noFill();
  beginShape();
  for (let p of currentPoints) vertex(p.x, p.y);
  endShape(CLOSE);

  for (let i = 0; i < trail.length - 1; i++) {
    let alpha = map(i, 0, trail.length, 0, 1);
    let b = map(themeLerp, 0, 1, 100, 80);
    stroke(trail[i].h, 80, b, alpha);
    strokeWeight(map(i, 0, trail.length, 1, 5));
    line(trail[i].x, trail[i].y, trail[i+1].x, trail[i+1].y);
  }

  noStroke();
  fill(currentColor);
  ellipse(x, y, 12, 12);
  fill(hue(currentColor), 80, 100, 0.2 * (1 - themeLerp));
  ellipse(x, y, 30, 30);
}

// quickly switch between the 4 different shapes instead of waiting 60 seconds every time
function keyPressed() {
  if (key === '1') setShape(0); // the star
  if (key === '2') setShape(1); // the circle
  if (key === '3') setShape(2); // the triangle
  if (key === '4') setShape(3); // the square
  
  // updates to the last minute so it doesnt conflict with key presses
  lastMinute = minute();
}
// creating the shapes
function setShape(type) {
  shapeType = type;
  let r = 250;
  if (type === 0) { //this is the star
    let outerR = r, innerR = r * 0.382;
    for (let i = 0; i < 60; i++) {
      let segment = floor(i / 6), p = (i % 6) / 6;
      let a1 = map(segment, 0, 10, 0, TWO_PI) - HALF_PI;
      let a2 = map(segment+1, 0, 10, 0, TWO_PI) - HALF_PI;
      let r1 = (segment % 2 === 0) ? outerR : innerR;
      let r2 = (segment % 2 === 0) ? innerR : outerR;
      targetPoints[i] = p5.Vector.lerp(createVector(cos(a1)*r1, sin(a1)*r1), createVector(cos(a2)*r2, sin(a2)*r2), p);
    }
  } 
  else if (type === 1) { // this is for the circle
    for (let i = 0; i < 60; i++) {
      let a = map(i, 0, 60, 0, TWO_PI) - HALF_PI;
      targetPoints[i] = createVector(cos(a) * r, sin(a) * r);
    }
  } 
  else if (type === 2) { // this one is the triangle
    for (let i = 0; i < 60; i++) {
      let side = floor(i / 20), p = (i % 20) / 20;
      let v1 = createVector(0, -r), v2 = createVector(r*0.86, r*0.5), v3 = createVector(-r*0.86, r*0.5);
      if (side === 0) targetPoints[i] = p5.Vector.lerp(v1, v2, p);
      else if (side === 1) targetPoints[i] = p5.Vector.lerp(v2, v3, p);
      else targetPoints[i] = p5.Vector.lerp(v3, v1, p);
    }
  } 
  else if (type === 3) { // this one is the square
    for (let i = 0; i < 60; i++) {
      let side = floor(i / 15), p = (i % 15) / 15;
      let s = r * 0.7;
      let v = [createVector(-s,-s), createVector(s,-s), createVector(s,s), createVector(-s,s)];
      targetPoints[i] = p5.Vector.lerp(v[side], v[(side+1)%4], p);
    }
  }
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }