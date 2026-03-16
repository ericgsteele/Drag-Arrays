/// <reference types="p5/global" />



let elements = ["earth","wind","fire","water","metal"];

let colors = [
  '#EF4454',//red
  
];

let balls = [];

function setup() {
  createCanvas(windowWidth,windowHeight);
}

function mouseDragged(){
  let ran = random(2,100);
  let b = new ball(mouseX, mouseY, ran);
  balls.push(b);
}

function draw() { 
  background(23,10,28, 40);

  for (let i = balls.length - 1; i >= 0; i--) {

    balls[i].move();
    balls[i].bounce();
    balls[i].fade();
    balls[i].show();
  
    if (balls[i].isDead()){
      balls.splice(i,1);
    }
  
  }

  if (balls.length == 0){
    fill('#CCEBBBbb');
    noStroke();
    textAlign(CENTER);
    textSize(32);
    text('drag', width/2, height/2);
  }

  stroke('#CCEBBB');
  noFill();
  rectMode(CENTER);
  rect(width/2, height/2, width-balls.length*2, height-balls.length*2, 4);

}

//BALLS OBJECT HERE:

class ball {
  constructor(x,y,r){
    this.r=r;
    this.x = x;
    this.y = y;

    this.xspeed = this.randomSpeed();
    this.yspeed = this.randomSpeed()

    this.col = color(random(colors)); // pick one color

    this.lifespan = 400;
    }

    fade(){
      this.lifespan -= 2;
    }

    randomSpeed(){
      let n;
      do {
        n = floor(random(-3,4));
      } while (n === 0);
      return n;
    }


  move(){
    this.x = this.x + this.xspeed;
    this.y = this.y + this.yspeed;
  }
  bounce(){
    if(this.x>width-(this.r/2) || this.x<(this.r/2)){
      this.xspeed = this.xspeed * -1;
    }
    if(this.y>height-(this.r/2) || this.y<(this.r/2)){
      this.yspeed = this.yspeed * -1;
    }
  }

  show(){
    strokeWeight(2);
    stroke(red(this.col), green(this.col), blue(this.col), this.lifespan);
    noFill();
    circle(this.x,this.y,this.r);
  }
  
  isDead(){
    return this.lifespan <= 0;
  }

}



function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

