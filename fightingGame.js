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


  console.log("        GAME STARTED        ");
  console.log(`${player1.name} | HP:${player1.hp}`);
  console.log(`${player2.name} | HP:${player2.hp}`);
  console.log("************************************");
  console.log(`Turn: ${player1.name}`);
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
