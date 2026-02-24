let player1 = {};
let player2 = {};
let currentTurn = 1;
let isGameActive = false;

function startGame() {
  // nombres 
  const name1 = "juan";
  const name2 = "camilo";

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
  isGameActive = true;

  console.log("GAME STARTED");
  console.log(`${player1.name} | HP:${player1.hp}`);
  console.log(`${player2.name} | HP:${player2.hp}`);
  gameLoop();
}

function gameLoop() {
  while (isGameActive) {
    const currentPlayer = currentTurn === 1 ? player1 : player2;
    const opponent      = currentTurn === 1 ? player2 : player1;

    showStatus();
    console.log("----------------------------");
    console.log(`Turn: ${currentPlayer.name}`);
    console.log("----------------------------");

    const choice = prompt(
      `${currentPlayer.name}, choose your action:\n` +
      `1 - Attack\n` +
      `2 - Defend\n` +
      `3 - Heal`
    );

    switch (choice) {
      case "1":
        attack(currentPlayer, opponent);
        break;
      case "2":
        defend(currentPlayer);
        break;
      case "3":
        heal(currentPlayer);
        break;
      default:
        console.log(" Invalid option. Choose 1, 2 or 3.");
        // no cambia turno si la opción fue inválida
        continue;
    }
  }
  console.log("        GAME OVER           ");
}

// funcion atacar 
const attack = (attacker, defender) => {
  if (!isGameActive) {
    console.log(" The game is over.")
    return;
  }
    
  const baseDamage = 20;
  let finalDamage = baseDamage;

  if (defender.isDefending) {
    // resta el ataque menos el defender 
    finalDamage = baseDamage - defender.defense; 
    // la defensa se consume al recibir el golpe
    defender.isDefending = false;
    console.log(`${defender.name} blocked the attack! Damage reduced to ${finalDamage}`);
  }
 
  // evitar que el daño se negativo 
  if (finalDamage < 0) finalDamage = 0; 
  // restar vida 
  defender.hp -= finalDamage;
  // Hp minimo sea 0 
  if (defender.hp < 0) defender.hp = 0; 

  console.log(`${attacker.name} attacks ${defender.name} for ${finalDamage} damage`);
  showStatus();
  checkWinner();
  if (isGameActive) changeTurn();
};

//funcion Defender
const defend = (player) => {
  if (!isGameActive){
    console.log("The game is over.");
    return;
  }
  player.isDefending = true;
  console.log(`${player.name} is in defense position!`);
  changeTurn();
};

function heal(player) {
  if (!isGameActive) {
    console.log("The game is over.");
    return;
  }

  const healingPoints = 10;
  player.hp += healingPoints;
  if (player.hp > 100) player.hp = 100;

  console.log(`${player.name} healed +${healingPoints} HP`);
  changeTurn();
}

function changeTurn() {
    //operador ternario o if corto
  currentTurn = currentTurn === 1 ? 2 : 1;
  showTurn();
}

function showTurn() {
  const currentPlayer = currentTurn === 1 ? player1 : player2;
  console.log(`Turn for: ${currentPlayer.name}`);
}

function showStatus() {
  console.log(`${player1.name}: ${player1.hp} HP | ${player2.name}: ${player2.hp} HP`);
}

// ---------- CHECK WINNER ----------
function checkWinner() {
  if (player1.hp <= 0 || player2.hp <= 0) {
    const winner = player1.hp <= 0 ? player2.name : player1.name;

    console.log(`${winner.toUpperCase()} WINS THE BATTLE!`);

    isGameActive = false;
  }
}

// ---------- START ----------
startGame();