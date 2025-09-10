let computerscore=0;
let playerscore=0;
const buttons = document.querySelectorAll('button');

function computerplay(){
    const choices=['rock','paper','scissors'];
    return choices[Math.floor(Math.random()*choices.length)];
}

function disabledbutton(){
    buttons.forEach(elem=>{
        elem.disabled=true;
    })
}

function roundplay(playerselection){
    let computerselection= computerplay();
    let winner="";
    if(
        (playerselection==='rock' && computerselection==='scissors')||
        (playerselection==='paper' && computerselection==='rock')||
        (playerselection==='scissors' && computerselection==='paper')
    ){
        playerscore+=1;
        winner = 'You win! this round ' + "<br><br>Player score: " + playerscore + "<br>Computer score: " + computerscore;
        if (playerscore===5)
        {
            winner+= '<br><br>You won the game, Reload the page to Play again!';
            disabledbutton();
        }

    }
    else if (playerselection === computerselection){
        winner="It's a tie. " + "<br><br>Player score: " + playerscore + "<br>Computer score: " + computerscore;
    }
        
    else{
        computerscore+=1;
         winner ='You lose! this round'+ "<br><br>Player score: " + playerscore + "<br>Computer score: " + computerscore;
        if(computerscore===5)
        {
            winner+='<br><br>Player lost the game, Reload the page to Play again!';
            disabledbutton();
        }
    }
    document.getElementById("winner").innerHTML=winner;
    return;
}
buttons.forEach(button =>{
    button.addEventListener('click',function(){
        roundplay(button.value);

    });
});
