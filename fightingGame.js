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

// funcion atacar 
const attack = (attacker, defender) => {
  const baseDamage = 20;
  let finalDamage = baseDamage;

  if (defender.isDefending) {
    // resta el ataque menos el defender 
    finalDamage = baseDamage - defender.defense; 
    // la defensa se consume al recibir el golpe
    defender.isDefending = false;
    console.log(`${defender.name} was defending! Damage reduced to ${finalDamage}`);
  }
 
  // evitar que el daño se negativo 
  if (finalDamage < 0) finalDamage = 0; 
  // restar vida 
  defender.hp -= finalDamage;
  // Hp minimo sea 0 
  if (defender.hp < 0) defender.hp = 0; 

  console.log(`${attacker.name} attacks ${defender.name} for ${finalDamage} damage`);
  console.log(`${defender.name} now has ${defender.hp} HP`);
};

//funcion Defender
const defend = (player) => {
  player.isDefending = true;
  console.log(`${player.name} is in defense position!`);
  console.log(`The next attack will be blocked`);
};


