const prompt = require("prompt-sync")()
let atkchoice = ""
const player = {
    name: "Guerrier du feu",
    pv: 100,
    atks: [
        { name: "flammeche", power: -10, accuracy: 1 },
        { name: "lance flamme", power: -20, accuracy: 2 },
        { name: "potion de feu", power: 10, accuracy: 1 },
        { name: "boule de feu", power: -30, accuracy: 3 },
    ]
}

const cpu = {
    name: "sombre lutin",
    pv: 100,
    atks: [
        { name: "expeliarmus", power: -10, accuracy: 1 },
        { name: "diffindo", power: -20, accuracy: 2 },
        { name: "episkey", power: 10, accuracy: 1 },
        { name: "Avada kedavra", power: -30, accuracy: 3 },
    ]
}

function choiceAtk() {
    let choice = null
    for (let i = 0; i < player.atks.length; i++) {
        console.log(i + 1 + ") " + player.atks[i].name);
    }
    choice = prompt("choisi une attaque")
    while (choice != 1 && choice != 2 && choice != 3 && choice != 4) {
        choice = prompt("tu t'es trompé, choise entyre 1 et 4")
    }
    return player.atks[parseFloat(choice) - 1]
}

function attaque(atk, target, hitter) {
    if (randomize(0, atk.accuracy) == atk.accuracy) {
        if (atk.power < 0) {
            console.log("l'attaque : " + atk.name + " touche et inflige a " + target.name + " " + atk.power + " de degat");
            target.pv += atk.power
        } else {
            console.log(hitter.name + " s'est soigné");
            
            hitter.pv += atk.power
            if (hitter.pv > 100) {
                hitter.pv = 100
            }
           
        }
    } else {
        console.log("l'attaque a echouée");
    }
}

function choiceCpu() {

    return cpu.atks[randomize(0, cpu.atks.length - 1)]
}

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

function displayStatus() {
    console.log(player.name + " pv : " + player.pv);
    console.log(cpu.name + " pv : " + cpu.pv);
    
}




function init() {
    while (cpu.pv > 0 && player.pv > 0) {
        displayStatus()
        atkchoice = choiceAtk()
        if (cpu.pv <= 0) {
            break
        }
        attaque(atkchoice, cpu, player)
        atkchoice = choiceCpu()
        attaque(atkchoice, player, cpu)
    }
}

init()