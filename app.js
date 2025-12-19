let boxes=document.querySelectorAll(".box");
let resbutton=document.querySelectorAll("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO=true; //starting
let count=0; //box visit

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
      box.disabled=true;
      count++;

      checkwinner();
    });
});

const checkwinner=()=>{
    for(let pattern of winPatterns){
        let val1=boxes[pattern[0]].innerText;
        let val2=boxes[pattern[1]].innerText;
        let val3=boxes[pattern[2]].innerText;

        if(val1!=""&&val2!=""&&val3!=""){
            if(val1===val2&&val2===val3){
                console.log("winner");

                showWinner(val1);
             
                   }
        }
    }
} 

const showWinner=(winner)=>{
   msg.innerText='Congratulations winner i';
msgContainer.classList.remove("hide");
}

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

newGameBtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);