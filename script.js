console.log("Welcome to Rock, Paper, Scissors Game")
function getComputerChoice() {
  const rps = ["rock", "paper", "scissors"]
  const choice = rps[Math.floor(Math.random() * rps.length)];
  return choice
}
//getComputerChoice()
function getHumanChoice() {
  const input = prompt("Enter your choice - rock, paper or scissors ")
  const choice = input.toLowerCase()
  //const rps = ["rock", "paper", "scissors"]
  //const choice = rps[Math.floor(Math.random() * rps.length)];
  return choice
  //
}
//getHumanChoice()
function playGame()  {
  let humanScore = 0
  let computerScore = 0
  function playRound(humanChoice, computerChoice)  {
    
    if (humanChoice === computerChoice)  {
      return "Tie"
    }
    else if ( humanChoice === "rock" && computerChoice === "scissors")  {
      humanScore++
      //return "You Win! Scissors beats Rock"
      return `You Win! ${humanChoice} beats ${computerChoice}`
    }
    else if ( humanChoice === "paper" && computerChoice === "rock")  {
      humanScore++
      //return "You Win! Rock beats Paper"
      return `You Win! ${humanChoice} beats ${computerChoice}`
    }
    else if ( humanChoice === "scissors" && computerChoice === "paper")  {
      humanScore++
      //return "You Win! Scissors beats paper"
      return `You Win! ${humanChoice} beats ${computerChoice}`
    }
    else if (humanChoice === "scissors" && computerChoice === "rock")  {
      computerScore++
      return `You Lose! ${computerChoice} beats ${humanChoice}`
    }
    else if (humanChoice === "rock" && computerChoice === "paper")  {
      computerScore++
      return `You Lose! ${computerChoice} beats ${humanChoice}`
    }
    else if (humanChoice === "paper" && computerChoice === "scissors")  {
      computerScore++
      return `You Lose! ${computerChoice} beats ${humanChoice}`
    }
    else  {
      return "Invalid input. Please try again."
    }
  }
 
  // let humanChoice = getHumanChoice()
  // let computerChoice = getComputerChoice()

  //Consle.log way 
  // console.log(playRound(getHumanChoice(), getComputerChoice()))
  // console.log(playRound(getHumanChoice(), getComputerChoice()))
  // console.log(playRound(getHumanChoice(), getComputerChoice()))
  // console.log(playRound(getHumanChoice(), getComputerChoice()))
  // console.log(playRound(getHumanChoice(), getComputerChoice()))
  // console.log (`humanScore - ${humanScore} : computerScore -  ${computerScore} `)

  //loop way
  for (let i=0;i<5;i++){
    let humanChoice = getHumanChoice()
    let computerChoice = getComputerChoice()
    let result = playRound(humanChoice, computerChoice)
    console.log(`Round ${i + 1} : ${result}`)

  console.log ("'''''''ScoreBoard'''''''")
  console.log("You", humanScore)
  console.log("Robot", computerScore)
    
  }
    if (humanScore > computerScore) {
        console.log(`You win the game! ${humanScore} - ${computerScore}`)
    } else if (computerScore > humanScore) {
        console.log(`Computer wins the game! ${computerScore} - ${humanScore}`)
    } else {
        console.log(`It's a tie! ${humanScore} - ${computerScore}`)
    }
}
playGame()