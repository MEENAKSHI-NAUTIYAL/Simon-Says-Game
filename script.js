let gameSeq=[];
let userSeq=[];
let btns=['blue','green','red','purple']
let started=false;
let level=0;
let h2=document.querySelector('h2');
const restart=document.querySelector('.rsrt');



document.addEventListener('keypress',function(){
    if(started==false){
         started=true;
    console.log("game started!");
    started=true;
      levelUp();
    }

    
});

function buttonFlash(btn) 
{
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    },250);


 

}
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randomIdx=Math.floor(Math.random()*3);
    let randomColor=btns[randomIdx];
    let randomBtn=document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    // console.log(randomIdx);
    //  console.log(randomColor);
    //   console.log(randomBtn);
    buttonFlash(randomBtn);


}
function resetGame() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];

}

 restart.addEventListener('click', function () {
        resetGame();
        started = true;
        levelUp();
     
    });   h2.innerText=`press any key to start ${level}`;



function checkAns(idx){
  
    // let idx=level-1;
    if(userSeq[idx]===gameSeq[idx]){
       if(userSeq.length===gameSeq.length){
        setTimeout(levelUp,1000);

       }

    }
    else{
        h2.innerHTML=`Game Over!  <br> your score was <b>${level} </b><br>Press any key to restart.`;
        document.querySelector('body').style.backgroundColor="red";
        setTimeout(function(){
              document.querySelector('body').style.backgroundColor="white";
        },250);
        

        resetGame();
    }
    

}
function btnPress(){
    // console.log('button was pressed');
    let btn=this;
    userColor=btn.getAttribute('id');
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
    btn.classList.add('uflash');
     setTimeout(function(){
        btn.classList.remove('uflash');
    },250);
    buttonFlash(btn);
}
let allBtns=document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click',btnPress);
}

