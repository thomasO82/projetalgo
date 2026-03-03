const prompt = require("prompt-sync")()

let choice = ""

console.log("vous etes dans une foret, deux chemin s'offre a vous, gauche (g), droite, (d)");
choice = prompt("entre ton choix")
while (choice != "g" && choice != "d") {
    choice = prompt("tu t'es tromper, d, g")
}

if (choice == "g") {
    console.log("au bout du chemin, vous rencontrez Jeffrey Epstein, que faite vous ?");
    choice = prompt("fuir (f), restez la, de toutre facon il a l'air cool (r)")
    while (choice != "f" && choice != "r") {
        choice = prompt("tu t'es tromper, f ou r")
    }
    if (choice == "f") {
        console.log("tu fuis, mais tu tombe sur Donald Trump, c'est la merde PERDU");

    } else {
        console.log("attention derriere PERDU");

    }
} else {
    console.log("Vous croisez une rousse qui mange de la tartiflette. que faites vous ?");
    choice = prompt("Vous appellez Thomas a la rescousse T, vous entammez la conversattion, C")
    while (choice != "T" && choice != "C") {
        choice = prompt("tu t'es gourer T ou C")
    }
    if (choice == "T") {
    console.log("Il arrive, mode BG, il se marie il vous dis merci GAGNER");
        
    }else{
        console.log("La rousse ne vous veux pas, PERDU");
        
    }

}
