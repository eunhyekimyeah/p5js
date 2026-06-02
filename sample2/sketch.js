function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240, 252, 244); // 흰색 배경
  
  fill(50); // 뒷 머리카락
  noStroke();
  rect(200, 250, 200, 100);
  
  fill(255, 248, 240); // 목
  stroke(0);
  strokeWeight(2);
  rect(270, 300, 60, 50, 0);
  
  fill('#4682B4'); // 몸통 (셔츠)
  stroke(0);
  strokeWeight(2);
  rect(200, 320, 200, 100, 50, 50, 0, 0); 
  line(300, 320, 300, 400); // 셔츠 중앙선
  fill('#F8F8DF');
  circle(290, 350, 8); // 단추
  circle(290, 365, 8);
  circle(290, 380, 8);

  stroke('#4682B4');// 2. 팔 (브이 포즈)
  strokeWeight(35);
  line(390, 370, 500, 280); //오른팔

  stroke(210, 170, 140); // 오른손
  strokeWeight(3);
  fill(255, 218, 185);
  ellipse(500, 280, 44, 38);
  stroke(255, 218, 185);
  strokeWeight(12);
  line(492, 262, 492, 230); //1손가락
  line(505, 262, 515, 232); //2손가락
  stroke(210, 170, 140);
  strokeWeight(4);
  noStroke();
  fill(255, 218, 185);
  ellipse(516, 230, 11, 11);
  ellipse(492, 228, 11, 11);

  fill(255, 248, 240); //얼굴
  stroke(0);
  strokeWeight(2);
  ellipse(300, 190, 220, 240);

  fill(50); // 머리카락
  arc(300, 170, 230, 250, PI, TWO_PI); // 윗머리
  rect(185, 170, 30, 200); // 왼쪽 머리
  rect(390, 170, 25, 200); // 오른쪽 머리

  noFill(); // 안경테
  strokeWeight(2);
  rect(230, 190, 60, 45, 50); // 왼쪽 알
  rect(310, 190, 60, 45, 50); // 오른쪽 알
  line(290, 205, 310, 205); // 안경 브릿지
  line(210, 205, 230, 205);
  line(370, 205, 390, 205);
  bezier(240, 200, 260, 190, 270, 190, 285, 200); // 눈꺼풀 왼
  bezier(315, 200, 330, 190, 340, 190, 360, 200); // 눈꺼풀 오
  

  fill(0); // 눈동자
  ellipse(270, 202, 8, 10);
  ellipse(330, 202, 8, 10);


  fill(50, 35, 20); // 눈썹
  noStroke();
  triangle(250, 171, 235, 183, 280, 185); //왼쪽 눈썹
  triangle(355, 171, 320, 183, 370, 185); //오른쪽 눈썹

  stroke(210, 170, 140)
  noFill();
  point(295, 235); point(305, 235); // 콧구멍

  fill(200, 80, 90);  // 입
  stroke(160, 60, 70);
  strokeWeight(2);
  arc(300, 250, 78, 52, 0, PI);
  fill(255, 255, 252);
  noStroke();
  arc(300, 250, 74, 38, 0, PI);
  stroke(160, 60, 70);
  strokeWeight(2);
  line(263, 250, 337, 250);
}