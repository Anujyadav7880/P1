let userScore=0;
let compScore=0;
const choices = document.querySelectorAll(".Game")
const msg=document.querySelector("#msg");
const userscorePara= document.querySelector("#user-score");
const compscorePara = document.querySelector("#com-scor");
const gencomchoice =() =>{
    const option=["rock","paper", "scissors"];
   const randomidx= Math.floor(Math.random()*3);
   return option[randomidx];
}
const drawGame =() =>{
    
    msg.innerText = "Game was draw:"
      msg.style.backgroundColor = "black";  

}  

const showwinner =(userwin, Gameid, compchoice)=>{
if(userwin){
     userScore++;
     userscorePara.innerText = userScore;
    msg.innerText =   `You win! Your ${Gameid} beats ${compchoice}`;
;
      msg.style.backgroundColor = "green"; 

}
else{
  compScore++;
  compscorePara.innerText = compScore;
    msg.innerText = `you lose!   ${compchoice} beats Your ${Gameid}`;
    msg.style.backgroundColor = "red";  

}
}

const playgame=(Gameid)=>{
    console.log("user choice =", Gameid)
const compchoice= gencomchoice();
console.log("comp choice =", compchoice)
if(Gameid === compchoice){
drawGame();
}
else{
    let userwin = true;
    if(Gameid === "rock"){
        userwin=compchoice === "paper" ? false :true;
    }
    else if(Gameid ==="paper"){
        userwin= compchoice === "scissors" ? false:true;
    }
    else{
        userwin=compchoice === "rock" ? false:true;
    }
    showwinner(userwin, Gameid, compchoice);
}
}





choices.forEach((Game)=>{
    console.log(Game);
    Game.addEventListener("click",()=>{
        const Gameid=Game.getAttribute("id")
        
        playgame(Gameid)
    })
})