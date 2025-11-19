let colorlist = ['gold', 'yellow', 'turquoise', 'red']
let checkb;
let p;
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(255);
  checkb = createCheckbox();
  checkb.size(100, 100)
  checkb.position(10, 100)
  p = createP('do you go against the check box?')
  p.position(30, 80)
  checkb = createCheckbox();
  checkb.size(100, 100)
  checkb.position(10, 180)
  p = createP('did you leave the library BOOK?')
  p.position(30, 160)
}

function draw() {
}