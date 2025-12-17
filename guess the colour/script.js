const option1 = document.querySelector(".but1");
const option2 = document.querySelector(".but2");
const option3 = document.querySelector(".but3");
const option4 = document.querySelector(".but4");

const score = document.getElementById("sc");
const restart = document.getElementById("restart");
const code = document.getElementById("code");

let currentscore = 0;
let correctAnswerIndex;

// random color generator
function randomColor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// new round
function newRound() {
  correctAnswerIndex = Math.floor(Math.random() * 4);
  let correctColor = randomColor();
  code.innerText = correctColor.toUpperCase();

  option1.style.backgroundColor =
    correctAnswerIndex === 0 ? correctColor : randomColor();
  option2.style.backgroundColor =
    correctAnswerIndex === 1 ? correctColor : randomColor();
  option3.style.backgroundColor =
    correctAnswerIndex === 2 ? correctColor : randomColor();
  option4.style.backgroundColor =
    correctAnswerIndex === 3 ? correctColor : randomColor();
}

// button 1
option1.addEventListener("click", () => {
  if (correctAnswerIndex === 0) {
    currentscore += 5;
  } else {
    currentscore -= 1;
  }
  score.innerText = `Score:${currentscore}`;
  newRound();
});

// button 2
option2.addEventListener("click", () => {
  if (correctAnswerIndex === 1) {
    currentscore += 5;
  } else {
    currentscore -= 1;
  }
  score.innerText = `Score:${currentscore}`;
  newRound();
});

// button 3
option3.addEventListener("click", () => {
  if (correctAnswerIndex === 2) {
    currentscore += 5;
  } else {
    currentscore -= 1;
  }
  score.innerText = `Score:${currentscore}`;
  newRound();
});

// button 4
option4.addEventListener("click", () => {
  if (correctAnswerIndex === 3) {
    currentscore += 5;
  } else {
    currentscore -= 1;
  }
  score.innerText = `Score:${currentscore}`;
  newRound();
});

// restart button
restart.addEventListener("click", () => {
  currentscore = 0;
  score.innerText = "Score:0";
  newRound();
});

// start the game
newRound();
