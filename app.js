let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg");
const userpara=document.querySelector("#user");
const comppara=document.querySelector("#comp");

const genCompChoice = () => {
    const options=["rock","paper","scissors"]
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawgame=()=>{
    msg.innerText="Draw Game.Play again.!!"
    msg.style.backgroundColor="#ffbd00"
}

const showWinner=(userWin,userChoice,compChoice)=>{
if(userWin){
    userscore++;
    userpara.innerText=userscore;
    msg.innerText=`You win!! Your ${userChoice} beats ${compChoice}`
    msg.style.backgroundColor="green"
}else{
    compscore++;
    comppara.innerText=compscore;
     msg.innerText=`You lose!! ${compChoice} beats your ${userChoice}`
     msg.style.backgroundColor="red"
}
}

const playGame=(userChoice)=>{
    console.log("user choice = ",userChoice);
    //computer choice
    let compChoice=genCompChoice();
    console.log("comp choice=",compChoice)

if(userChoice===compChoice){
    drawgame();
}else{
    let userWin=true;
    if(userChoice==="rock"){
        userWin=compChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
        userWin= compChoice==="scissors"?false:true;
        }else{
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
}
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
       let userChoice=choice.getAttribute("id");
        playGame(userChoice)
    })
})