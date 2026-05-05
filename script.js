const buttons = document.querySelectorAll(".elements button");
const playAgainBtn = document.querySelector("button.play-again");
let msgText;
let userSelectedValue;

let textPara = document.querySelector("p.msg-text");
let choiceArr = ["Rock", "Paper", "Scissors"];

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        this.classList.add("selected");
        buttons.forEach((btn) => {
            btn.disabled = true;
            btn.classList.remove("hover-state");
        })
        
        setTimeout(() => {
            playAgainBtn.style.bottom = "100px";
        }, 3000);

        userSelectedValue = this.getAttribute("data");
        matchValue(parseInt(userSelectedValue));
    })
})

playAgainBtn.addEventListener("click", function() {
    buttons.forEach((btn) => {
        btn.disabled = false;
        btn.classList.add("hover-state");
        btn.classList.remove("selected");
    })
    this.style.bottom = "-250px";
    msgText = "Chose one again...";
    textPara.innerHTML = msgText;
    textPara.classList.remove("white")
    textPara.classList.remove("green")
    textPara.classList.remove("red")
})

function matchValue( userValue ) {
    let randomValue = Math.floor((Math.random() * 3) + 1);

    if ( 
        userValue === 1 && randomValue === 2 ||
        userValue === 2 && randomValue === 3 ||
        userValue === 3 && randomValue === 1
     ) {
        msgText = "Computer is chosing. Please wait...";
        textPara.innerHTML = msgText;
        computerWin(userValue, randomValue);
    } else if ( 
        randomValue === 1 && userValue === 2 ||
        randomValue === 2 && userValue === 3 ||
        randomValue === 3 && userValue === 1
    ) {
        msgText = "Computer is chosing. Please wait...";
        textPara.innerHTML = msgText;
        userWin(userValue, randomValue);
    } else if ( randomValue === userValue ) {
        msgText = "Computer is chosing. Please wait...";
        textPara.innerHTML = msgText;
        gameDraw(userValue, randomValue);
    }
}

function computerWin(userValue, randomValue) {
    textPara.classList.remove("white")
    textPara.classList.remove("green")
    textPara.classList.remove("red")
    setTimeout(() => {
        msgText = `Oh, no! You chose "${choiceArr[userValue - 1]}", but Computer chose "${choiceArr[randomValue - 1]}". So Computer is win.`;
        textPara.innerHTML = msgText;
        textPara.classList.add("red")
    }, 3000);
}
function userWin(userValue, randomValue) {
    textPara.classList.remove("red")
    textPara.classList.remove("white")
    textPara.classList.remove("green")
    setTimeout(() => {
        msgText = `Oh, yes! Computer chose "${choiceArr[randomValue - 1]}", where you have chose "${choiceArr[userValue - 1]}". So you are win.`;
        textPara.innerHTML = msgText;
        textPara.classList.add("green")
    }, 3000);
}
function gameDraw(userValue, randomValue) {
    textPara.classList.remove("red")
    textPara.classList.remove("green")
    textPara.classList.remove("white")
    setTimeout(() => {
        msgText = `Ah! You chose "${choiceArr[userValue - 1]}" and Computer chose "${choiceArr[randomValue - 1]}" too. So game is draw now.`;
        textPara.innerHTML = msgText;
        textPara.classList.add("white")
    }, 3000);
}
