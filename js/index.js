const board = document.querySelector('.board')

let food = {
  x: 4,
  y: 5
}

let snakeArr = [{ x: 8, y: 15 }]
let speed = 5;
let pTime = 0;
let score = 0;
let inputdir = { x: 0, y: 0 }
const foodSound = new Audio('music/food.mp3');
const gameOver = new Audio('music/gameover.mp3');
const music = new Audio('music/music.mp3');
const moveS = new Audio('music/move.mp3');

// game function

function main (cTime) {
  window.requestAnimationFrame(main)
  if ((cTime - pTime) / 1000 < 1 / speed) {
    return
  }
  pTime = cTime

  gameEngine()
}

// game start  creating head and food item
function isColiide(sarr) {
 
  if (sarr[0].x == 18 || sarr[0].y == 18 || sarr[0].x == 0 || sarr[0].y == 0)
  {
    music.pause();
    gameOver.play();
    // alert("gameover");
    score = 0;
    music.play();
   document.querySelector('.score-box').innerHTML = `Score: ${score}`;
    return true;
  }  

  for (let i = 1; i < sarr.length; i++) {
    if (sarr[i].x === sarr[0].x && sarr[i].y === sarr[0].y) {
      score = 0;
      music.pause();
       gameOver.play();
   document.querySelector('.score-box').innerHTML = `Score: ${score}`;
      return true;
    }
    
   
  }
}
function gameEngine () {
  // part 1 updating the snake arr and food/////////////////////

  if (isColiide(snakeArr)) {
    // sound off
    inputdir = { x: 0, y: 0 }
    alert('game over');
      snakeArr = [{ x: 8, y: 15 }];
      //   music on
      score = 0;
    }
    
    //  if you have eaten the food increment the score and regenerate the food

  if (snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
    foodSound.play();
    score += 1;
    if (score > highScoreval) {
      let highScoreval = score;
      localStorage.setItem('hiscore', JSON.stringify(highScoreval));
      document.querySelector('.hiscore-box').innerHTML = `High Score:  ${highScoreval}`;
    }
    document.querySelector('.score-box').innerHTML = `Score: ${score}`;
        snakeArr.push({ x: snakeArr[0].x + inputdir.x, y: snakeArr[0].y + inputdir.y });
        let a = 2, b = 16;
      food = { x: Math.round(a + (b - a) * Math.random()), y: Math.round(a + (b - a) * Math.random()) }
    
    }

    
    // moving the snake

    for (let i = snakeArr.length - 2; i >= 0; i--) {
      
        snakeArr[i + 1] = { ...snakeArr[i] };
    }

    snakeArr[0].x += inputdir.x;
    snakeArr[0].y += inputdir.y;



  //  part2: displaying snake head//////////////////////////////////////

//   
    board.innerHTML = ''

    //   for snake head craetion

    snakeArr.forEach((elem, i) => {
      const snakehead = document.createElement('div')
      snakehead.style.gridRowStart = elem.y
      snakehead.style.gridColumnStart = elem.x
      if (i == 0) {
        snakehead.classList.add('head')
      } else {
        snakehead.classList.add('snake')
      }

      board.appendChild(snakehead)
    })

    //  for food creation

    const snakeFood = document.createElement('div')
    snakeFood.style.gridRowStart = food.y
    snakeFood.style.gridColumnStart = food.x
    snakeFood.classList.add('food')
    board.appendChild(snakeFood)
  
}

let hiscore = localStorage.getItem('hiscore');
if (hiscore === null) {
   highScoreval = 0;
  localStorage.setItem('hiscore', JSON.stringify(highScoreval));
}
else {
  highScoreval = JSON.parse(hiscore);
 document.querySelector('.hiscore-box').innerHTML = `High Score:  ${hiscore}`;
}
window.requestAnimationFrame(main)
 music.play();
window.addEventListener('keydown', e => {
  //   inputdir = { x: 0, y: 1 }
     moveS.play();
  
  const snHead = document.querySelector('head');
 
  switch (e.key) {
     
        case 'ArrowUp':
            console.log('up')
            inputdir.x = 0
        inputdir.y = -1

        
            break;   
         case 'ArrowDown':
            console.log('down')
            inputdir.x = 0
            inputdir.y = 1
            break;   
         case 'ArrowLeft':
            console.log('left')
            inputdir.x = -1;
        inputdir.y = 0;
        console.log(snHead);
        snHead.classList.add('turn');
            break;   
         case 'ArrowRight':
            console.log('Right')
            inputdir.x = 1;
            inputdir.y = 0;
            break;   
        default:
            break;   
    }


})
