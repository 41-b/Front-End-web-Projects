

const choices = ['rock', 'paper', 'scissors'];
const player = document.getElementById('player');
const computer = document.getElementById('computer');
const result = document.getElementById('result');
let pScoreDisplay = document.getElementById('pscore');
let cScoreDisplay = document.getElementById('cscore');

let playerScore = 0;

let computerScore = 0;
computerScore.classList.add('lose');

function playGame(playerChoice){
    const computerChoice = choices[Math.floor(Math.random()*3)];
   console.log(computerChoice);
           player.textContent = `PLAYER: ${playerChoice}`;

   computer.textContent = `COMPUTER: ${computerChoice}`;
   if(playerChoice === computerChoice){
        result.textContent = 'IT IS A TIE';
        result.classList.add('tie');
   }
   else if((playerChoice === 'rock' && computerChoice === 'scissors') || (playerChoice === 'paper' && computerChoice === 'rock') || (playerChoice === 'scissors' && computerChoice === 'paper') ){
        result.textContent = 'YOU WIN!'
        playerScore++;
        pScoreDisplay.textContent = playerScore;
        result.classList.remove('tie', 'lose');
        result.classList.remove('lose');
        result.classList.add('win');

    }
    else{
        
        result.textContent = 'YOU LOSE!'
        computerScore++;
        cScoreDisplay.textContent = computerScore;

       result.classList.remove('tie', 'win');
        result.classList.add('lose');

    }
}
