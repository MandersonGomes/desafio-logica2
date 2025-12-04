// Declaring variables
let level;

// Declaring the functions
function levelOfPlayer(score) {
  if (score <= 10) {
    level = "Ferro";
  } else if (score >= 11 && score <= 20) {
    level = "Bronze";
  } else if (score >= 21 && score <= 50) {
    level = "Prata";
  } else if (score >= 51 && score <= 80) {
    level = "Ouro";
  } else if (score >= 81 && score <= 90) {
    level = "Diamante";
  } else if (score >= 91 && score <= 100) {
    level = "Lendário";
  } else {
    level = "Imortal";
  }
}

function scoreRankedGames(win, lost) {
  let finalScore = win - lost;
  levelOfPlayer(finalScore);
  return finalScore;
}

function message() {
  let scoreVictory = scoreRankedGames(200, 3);
  console.log(`O Herói tem saldo de ${scoreVictory} e está no nível ${level}`);
}

message();
