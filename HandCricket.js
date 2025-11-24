let totalScore = 0;


function simHandCricket(playerMov) {

    const comMove = autoComMove();
    let result = '';

    if (playerMov === comMove) {
        result = `You are OUT!  &nbsp;&nbsp;  Click Reset Game...`;
        totalScore = 0;
    } 
    else {
        if(playerMov === '0'){
            totalScore += Number(comMove);
            result = `You Scored ${playerMov} runs!  &nbsp;&nbsp;&nbsp;  Total Runs: ${totalScore}`;
        }
        else{
            totalScore += Number(playerMov);
            result = `You Scored ${playerMov} runs!  &nbsp;&nbsp;&nbsp;  Total Runs: ${totalScore}`;
        }
    }   

    document.querySelector('.HC-Move').innerHTML = `Your Move: <b>${playerMov}</b> &nbsp;&nbsp; Computer Move: <b>${comMove}</b>`;

    document.querySelector('.HC-Result').innerHTML = result;

    //document.querySelector('.HC-CScore').innerHTML = `Current Total Score: <b>${totalScore}</b>`;
}   

function resetGame() {

    totalScore = 0;

    document.querySelector('.HC-Move').innerHTML = `Your Move: <b> - </b> &nbsp;&nbsp; Computer Move: <b> - </b>`;

    document.querySelector('.HC-Result').innerHTML = `Game Restarted! Start Scoring Again.`;

    //document.querySelector('.HC-CScore').innerHTML = `Current Score: <b>0</b>`;
}

function autoComMove() {

    const randomNumber = Math.floor(Math.random() * 7); // 0 to 6
    
    return String(randomNumber);
}