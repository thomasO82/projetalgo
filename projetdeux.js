const prompt = require("prompt-sync")()
const arrayQuestion = [
    {
        question: "quelle est la couleur de la mer ?",
        answers : ["a) bleu", "b) blanc", "c) rouge","d) violet"],
        goodAnswer : "a"
    },
     {
        question: "quelle est la couleur du cheval blanc ?",
        answers : ["a) bleu", "b) blanc", "c) rouge","d) violet"],
        goodAnswer : "b"
    },
]
let score = 0
let choice = ""

for (let i = 0; i < arrayQuestion.length; i++) {
    console.log(arrayQuestion[i].question);
    for (let j = 0; j < arrayQuestion[i].answers.length; j++) {
        console.log(arrayQuestion[i].answers[j]);
    }
    choice = prompt("Choisi une reponse :")
    while (choice != "a" && choice != "b" && choice != "c" && choice != "d" ) {
         choice = prompt("tu t'es trompé, Choisi une reponse :")
    }
    if (choice == arrayQuestion[i].goodAnswer) {
        score++
        console.log("bonne reponse");
    }else{
        console.log("mauvaise reponse");
        
    }
}

console.log("Vous avez un score de " + score + " / " + arrayQuestion.length);


