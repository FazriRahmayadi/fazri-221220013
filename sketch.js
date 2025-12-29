let objects = [];
let currentType = "box";
let clickSound;

function preload() {
  clickSound = loadSound("click.mp3");
}

class PlacedObject {
  constructor(type, x, y) {
    this.type = type;
    this.x = x;
    this.y = y;
  }

  draw() {
    push();
    translate(this.x, this.y, 0);

    specularMaterial(200, 160, 120);
    shininess(80);

    if (this.type === "box") box(80);
    if (this.type === "sphere") sphere(45);
    if (this.type === "cylinder") cylinder(30, 70);

    pop();
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  ambientLight(120);
  directionalLight(255, 255, 255, -1, -1, -1);
  pointLight(255, 255, 255, 0, -300, 300);

  document.getElementById("box").onclick = () => currentType = "box";
  document.getElementById("sphere").onclick = () => currentType = "sphere";
  document.getElementById("cylinder").onclick = () => currentType = "cylinder";
  document.getElementById("undo").onclick = () => objects.pop();
}

function draw() {
  background(220);
  orbitControl();
  for (let obj of objects) obj.draw();
}

function mousePressed() {
  if (clickSound.isLoaded()) clickSound.play();

  let x = mouseX - width / 2;
  let y = mouseY - height / 2;
  objects.push(new PlacedObject(currentType, x, y));
}
