let userScore =0;
let comScore=0;
let cnt=0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const userscoreborad = document.querySelector("#user-score")
const comscoreborad = document.querySelector("#com-score")
const mode = document.querySelector("#btn");
const body = document.querySelector("body")

const thewinner = (Winner,userChoice,comChoice)=>{
if(Winner){
    userScore++;
    console.log("You are the winner");
    msg.innerText=`You win! You choose ${userChoice} : Com choose ${comChoice}`;
    msg.style.background="Green";
    userscoreborad.innerText=userScore;
    // userscoreborad.innerText=comScore;
}
else{ 
    comScore++;
    console.log("You are the loser");
     msg.innerText=`You lose! You choose ${userChoice} : Com choose ${comChoice}`;
    msg.style.background="red";
    // userscoreborad.innerText=userScore;
    comscoreborad.innerText=comScore;
}
}

const Random = ()=>{
    const option = ["rock","paper","scissors"];
    const comChoice = Math.floor(Math.random()*3);
    
    return option[comChoice];
}

const playgame = (userChoice)=>{
console.log("User choice : ",userChoice);
const comChoice = Random();
console.log("Com choice : ",comChoice);
if(userChoice===comChoice){
    userScore++;
    comScore++;
    msg.innerText=`You draw! Both choose ${userChoice}`;
    msg.style.background="brown";
     console.log("Game is draw");
    userscoreborad.innerText=userScore;
    comscoreborad.innerText=comScore;
}
else{
    let Winner=true;
if(userChoice==="rock"){
Winner = comChoice==="paper"?false:true;
}
else if(userChoice==="paper"){
    Winner = comChoice==="rock"?true:false;
}
else{
    Winner = comChoice==="paper"?true:false;
}
thewinner(Winner,userChoice,comChoice);
}

}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        
        const userChoice=choice.getAttribute("id");
        playgame(userChoice);
    });
});
mode.addEventListener("click",()=>{
    if(cnt%2==0){
        mode.innerText="Light Mode";
        body.style.background="#121212";
        body.style.color="white"
        cnt++
         choices.addEventListener("mouseover",()=>{
         choices.style.background="white";
    });
    }
    else{
        mode.innerText="Dark Mode";
        body.style.background="white";
        body.style.color="black"
        cnt++;
    }
})