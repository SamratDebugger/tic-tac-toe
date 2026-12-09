const boxes = document.querySelectorAll(".boxes");

const resetGame = document.querySelector("#resetGame");
const winMsg = document.querySelector("#winMsg");
const firstColor = "#46351d";
const fourthColor = "#7bb2d9";
let turnX = true;
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6],
];

const restartGame = () => {
  turnX = true;
  enableBoxes();
  winMsg.style.display = "none";
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerHTML = "";
  }
};

const showWinner = (winner) => {
  winMsg.innerHTML = ` Congratulations, Winner Is ${winner} `;
  winMsg.style.display = "block";
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val == pos2Val && pos2Val == pos3Val) {
        console.log("winner", pos1Val);
        showWinner(pos1Val);
        resetGame.innerHTML = "New Game";
      }
    }
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnX) {
      box.innerHTML = "X";
      box.style.color = firstColor;
      turnX = false;
    } else {
      box.innerHTML = "O";
      box.style.color = fourthColor;
      turnX = true;
    }
    box.disabled = true;

    checkWinner();
  });
});

resetGame.addEventListener("click", restartGame);
