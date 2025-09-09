let userscore =0;
let compscore =0;
const choices =document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
        console.log("choice was clicked",userchoice);
        playGame(userchoice);

    });
});
const gencompchoice=()=>{
    const options =["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
} 
const darwGame =()=>{
    console.log("Game was Draw");
    msg.innerText="Game was Draw Play Again.";
    msg.style.backgroundColor ="#081b31";
}
const showWinner =(userWin,userchoice,compchoice)=>{
if(userWin){
    userscore++;
     userScorePara.innerText=userscore;
    console.log("You Win");
    msg.innerText =  `You Win! Your ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor ="green";
}
else{
    compscore++;
    compScorePara.innerText=compscore;
    console.log("You Lose");
    msg.innerText =`You Lose! You Lost ${compchoice} beats Your ${userchoice}`;
    msg.style.backgroundColor="red";
}
}
const playGame =(userchoice)=>{
    console.log("user choice =",userchoice);
     const compchoice = gencompchoice();
    console.log("comp choice=",compchoice);
    if(userchoice === compchoice){
    darwGame();
}
else{
    let userWin =true;
    if(userchoice === "rock"){
        userwin = compchoice == "paper"?false:true;
    }
    else if(userchoice==="paper"){
        userWin = compchoice == "scissors"?false:true;
    
    }
    else {
        userWin = compchoice == "rock"?false:true;

    }
    showWinner(userWin,userchoice,compchoice);
}
}

