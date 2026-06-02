
// 배경 도트들의 위치와 색상을 관리할 배열
let dots = [];

function setup() {
  createCanvas(600, 400);
  
  // 땡땡이 무늬 색 정의
  let colors = [
    color(200, 240, 230), // 민트
    color(255, 215, 225), // 핑크
    color(210, 235, 255), // 하늘
    color(255, 245, 200)  // 노랑
  ];
  
  // 땡땡이 무늬 정의
  for (let i = 0; i < 25; i++) {
    dots.push({
      x: random(0, width),
      y: random(0, height),
      size: random(12, 22),       // 크기 랜덤
      speed: random(0.8, 1.8),    // 속도 랜덤
      col: random(colors)         // 색상 4개 중 랜덤
    });
  }
}

function draw() {
  background(240, 252, 244); // 기본 배경색
  
  // 땡땡이 무늬가 흘러가는 배경 구현
  noStroke();
  for (let i = 0; i < dots.length; i++) {
    fill(dots[i].col);
    circle(dots[i].x, dots[i].y, dots[i].size);
    
    if (mouseIsPressed) {
      dots[i].x += dots[i].speed * 10; // 클릭 시 6배 빠르게 이동
    } else {
      dots[i].x += dots[i].speed;
    }
    
    // 화면 오른쪽 끝을 벗어나면 왼쪽 끝 너머로 이동시켜 무한 루프 구현
    if (dots[i].x > width + dots[i].size) {
      dots[i].x = -dots[i].size;
      dots[i].y = random(0, height); // 리셋될 때 Y축 높이를 랜덤하게 섞어줌
    }
  }

  
  rect(200, 250, 200, 100);
  
  fill(255, 248, 240); // 목
  stroke(0);
  let weight = 2;
  strokeWeight(weight);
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

  // 1. 브이 손 흔들기 모션
  let handAngle = sin(frameCount * 0.1) * 0.15; 
  push();
  translate(390, 370);
  rotate(handAngle);
  translate(-390, -370);

  stroke('#4682B4'); // 오른팔
  strokeWeight(35);
  line(390, 370, 500, 280); 

  stroke(210, 170, 140); // 오른손
  strokeWeight(3);
  fill(255, 218, 185);
  ellipse(500, 280, 44, 38);
  stroke(255, 218, 185);
  strokeWeight(12);
  line(492, 262, 492, 230); 
  line(505, 262, 515, 232); 
  stroke(210, 170, 140);
  strokeWeight(4);
  noStroke();
  fill(255, 218, 185);
  ellipse(516, 230, 11, 11);
  ellipse(492, 228, 11, 11);
  pop(); 

  fill(255, 248, 240); // 얼굴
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
  line(290, 205, 310, 205); 
  line(210, 205, 230, 205);
  line(370, 205, 390, 205);
  
  // 2. 안경 반짝임 모션
  push();
  colorMode(RGB, 255);
  let flashAmt = (sin(frameCount * 0.15) + 1) / 2; 
  let c1 = color(255, 255, 255, 0);   
  let c2 = color(255, 255, 255, 180); 
  let flashColor = lerpColor(c1, c2, flashAmt);
  
  fill(flashColor);
  noStroke();
  quad(240, 192, 265, 192, 255, 233, 232, 230);
  quad(320, 192, 345, 192, 335, 233, 312, 230);
  pop();

  noFill();
  stroke(0);
  strokeWeight(2);
  bezier(240, 200, 260, 190, 270, 190, 285, 200); 
  bezier(315, 200, 330, 190, 340, 190, 360, 200); 
  
  fill(0); // 눈동자
  ellipse(270, 202, 8, 10);
  ellipse(330, 202, 8, 10);

  fill(50, 35, 20); // 눈썹
  noStroke();
  triangle(250, 171, 235, 183, 280, 185); 
  triangle(355, 171, 320, 183, 370, 185); 

  stroke(210, 170, 140);
  noFill();
  point(295, 235); point(305, 235); 

  // 3. 입 웃음 크기 변화 모션
  let mouthScale = 1 + sin(frameCount * 0.08) * 0.12;
  let baseW = 78 * mouthScale;
  let baseH = 52 * mouthScale;
  
  fill(200, 80, 90);  
  stroke(160, 60, 70);
  strokeWeight(2);
  arc(300, 250, baseW, baseH, 0, PI);
  
  fill(255, 255, 252); 
  noStroke();
  arc(300, 250, baseW - 4, baseH - 14, 0, PI);
  
  stroke(160, 60, 70);
  strokeWeight(2);
  line(300 - (baseW / 2), 250, 300 + (baseW / 2), 250); 
  
  // 4. 볼터치 모션 (키보드 이벤트 spacebar)
  if (keyIsPressed && (key === ' ')) {
    push();
    noStroke();
    fill(255, 100, 120, 50); // 투명도가 있는 붉은색
    ellipse(240, 220, 35, 20); // 왼쪽 볼터치
    ellipse(360, 220, 35, 20); // 오른쪽 볼터치
    pop();
  }
}

function keyPressed() {
  if (key === 'g' || key === 'G') {
    saveGif('my_portrait_motion', 3);
  }
}