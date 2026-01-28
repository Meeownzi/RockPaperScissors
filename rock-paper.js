let playerScore =0;
let computerScore=0;
function playRock() {
    const randomNumberRock= Math.random();
                let computerMoveRock= '';
                
                if (randomNumberRock>=0 && randomNumberRock < 1/3) {
                    computerMoveRock= 'rock';
                } else if (randomNumberRock>=1/3 && randomNumberRock < 2/3) {computerMoveRock= 'paper';
                    } else if (randomNumberRock >= 2/3 && randomNumberRock <=1) {computerMoveRock='scissors';}
                
                console.log(computerMoveRock);
                
                let resultRock = '';
                if (computerMoveRock ==='rock') { resultRock='Tie 😐'
                } else if ( computerMoveRock=== 'paper') {resultRock= 'you lose 😢';computerScore++;}
                    else if ( computerMoveRock === 'scissors') { resultRock =' you win 🥳';playerScore++;}

                console.log(resultRock);

                document.getElementById("resultBox").textContent =
                `you picked rock. computer picked ${computerMoveRock}. ${resultRock}`
                document.getElementById("playerScore").textContent = playerScore;
                document.getElementById("computerScore").textContent = computerScore;
}
function playPaper() {
    const randomNumberPaper= Math.random();
                let computerMovePaper= '';
                
                if (randomNumberPaper>=0 && randomNumberPaper < 1/3) {
                    computerMovePaper= 'rock';
                } else if (randomNumberPaper>=1/3 && randomNumberPaper < 2/3) {computerMovePaper= 'paper';
                    } else if (randomNumberPaper >= 2/3 && randomNumberPaper <=1) {computerMovePaper='scissors';}
                
                console.log(computerMovePaper);
                
                let resultPaper = '';
                if (computerMovePaper ==='rock') { resultPaper='you win 🥳';playerScore++;
                } else if ( computerMovePaper=== 'paper') {resultPaper= 'Tie 😐'}
                    else if ( computerMovePaper === 'scissors') { resultPaper =' you lose 😢';computerScore++;}

                console.log(resultPaper);

                document.getElementById("resultBox").textContent =
                `you picked paper. computer picked ${computerMovePaper}. ${resultPaper}`
                document.getElementById("playerScore").textContent = playerScore;
                document.getElementById("computerScore").textContent = computerScore;
}
function playScissors() {
    const randomNumberScissors= Math.random();
                let computerMoveScissors= '';
                
                if (randomNumberScissors>=0 && randomNumberScissors < 1/3) {
                    computerMoveScissors= 'rock';
                } else if (randomNumberScissors>=1/3 && randomNumberScissors < 2/3) {computerMoveScissors= 'paper';
                    } else if (randomNumberScissors >= 2/3 && randomNumberScissors <=1) {computerMoveScissors='scissors';}
                
                console.log(computerMoveScissors);
                
                let resultScissors = '';
                if (computerMoveScissors ==='rock') { resultScissors='you lose 😢';computerScore++;
                } else if ( computerMoveScissors=== 'paper') {resultScissors= 'you win 🥳';playerScore++; }
                    else if ( computerMoveScissors === 'scissors') { resultScissors =' Tie 😐'}

                console.log(resultScissors);

                document.getElementById("resultBox").textContent =
                `you picked scissors. computer picked ${computerMoveScissors}. ${resultScissors}`
                document.getElementById("playerScore").textContent = playerScore;
                document.getElementById("computerScore").textContent = computerScore;
}

