let userscore=0;
let compscore=0;


let btns=document.querySelectorAll(".choice-btn");
let uscore=document.querySelector("#user-score");
let cscore=document.querySelector("#comp-score");
//console.log(uscore.innerHTML);
let res=document.querySelector("#msg-result");
let msg=document.querySelector(".msg");
function compinp(){
    let options=["rock","paper","scissors"];
    let randidx=Math.floor(Math.random()*3);
    let compval=options[randidx];
    return compval;
}

function gamedraw(){
   // alert("Game was drawn.. play again");
   res.innerHTML="GAME DRAWN! PLAY AGAIN";
   msg.classList.add("draw");
}
function wimmsg(){
    res.innerHTML="YOU WON THE GAME";
}
function losemsg(){
    res.innerHTML="YOU LOST THE GAME";
}

function checkWinner(userval){
    let compval=compinp(); 

    console.log("user-val and comp-val :-", userval, compval);
    if(userval===compval){
        gamedraw();
    }
    else{
       
         let userwin=true;
        if(userval==="rock"){
            userwin=compval==="paper"? false : true;
        }else if(userval==="paper"){
            userwin=compval==="scissors" ? false : true;
        }
        else{
            userwin=compval==="rock" ? false : true;
        }

        if(userwin){
            userscore++;
            uscore.innerHTML=`${userscore}`;
            setTimeout(wimmsg,100);
           
           // console.log("you're the winner");
        }else{
            compscore++;
            cscore.innerHTML=`${compscore}`;
            setTimeout(losemsg,100);
           
            //console.log("comp is winner");
        }
    }
   
}

function reset(){
    res.innerHTML="CHOOSE YOUR MOVE";
    msg.classList.remove("draw");
}
btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        //console.log(btn);
        reset();
        let userval=btn.getAttribute("id");
        checkWinner(userval);
    });
})