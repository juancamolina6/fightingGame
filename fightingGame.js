let player1 = {};
let player2 = {};
let currentTurn = 1;

function startGame() {
  // Simple names for now
  const name1 = "Warrior";
  const name2 = "Mage";

  player1 = {
    name: name1,
    hp: 100,
    defense: 20,
    isDefending: false,
  };

  player2 = {
    name: name2,
    hp: 100,
    defense: 20,
    isDefending: false,
  };


  console.log("        GAME STARTED        ");
  console.log(`${player1.name} | HP:${player1.hp}`);
  console.log(`${player2.name} | HP:${player2.hp}`);
  console.log("************************************");
  console.log(`Turn: ${player1.name}`);
}