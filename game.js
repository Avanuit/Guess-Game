const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function startGame() {
    console.log("Bienvenido al juego definitivo de adivinar el número.");

    let difficulty = await ask(
        "Elige dificultad:\n1 - Fácil (1-10, 5 intentos)\n2 - Medio (1-50, 7 intentos)\n3 - Difícil (1-100, 10 intentos)\n"
    );

    let maxNumber;
    let maxAttempts;

    switch (difficulty) {
        case "1":
            maxNumber = 10;
            maxAttempts = 5;
            break;
        case "2":
            maxNumber = 50;
            maxAttempts = 7;
            break;
        case "3":
            maxNumber = 100;
            maxAttempts = 10;
            break;
        default:
            console.log("Dificultad inválida. Se seleccionará modo Fácil por defecto.");
            maxNumber = 10;
            maxAttempts = 5;
    }

    const secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    let currentAttempts = 0;
    let hasGuessed = false;

    console.log(`Estoy pensando en un número entre 1 y ${maxNumber}.`);
    console.log(`Tienes ${maxAttempts} intentos. Escribe 0 para rendirte.`);

    while (currentAttempts < maxAttempts) {
        let input = await ask(`Intento ${currentAttempts + 1} de ${maxAttempts}. Ingresa tu número: `);
        let userGuess = parseInt(input);

        if (isNaN(userGuess)) {
            console.log("Debes ingresar un número válido.");
            continue;
        }

        if (userGuess === 0) {
            console.log(`Te rendiste. El número era ${secretNumber}.`);
            break;
        }

        if (userGuess < 1 || userGuess > maxNumber) {
            console.log(`El número debe estar entre 1 y ${maxNumber}.`);
            continue;
        }

        currentAttempts++;

        let difference = Math.abs(secretNumber - userGuess);

        if (difference === 0) {
            let score = (maxAttempts - currentAttempts + 1) * 10;
            console.log(`Correcto. Adivinaste el número en ${currentAttempts} intentos.`);
            console.log(`Tu puntaje es: ${score} puntos.`);
            hasGuessed = true;
            break;
        } else if (difference <= Math.floor(maxNumber * 0.05)) {
            console.log("Muy caliente.");
        } else if (difference <= Math.floor(maxNumber * 0.15)) {
            console.log("Caliente.");
        } else {
            console.log("Frío.");
        }

        if (userGuess < secretNumber) {
            console.log("El número es mayor.");
        } else {
            console.log("El número es menor.");
        }
    }

    if (!hasGuessed && currentAttempts >= maxAttempts) {
        console.log(`Has perdido. El número era ${secretNumber}.`);
    }

    let playAgain = await ask("¿Quieres jugar nuevamente? (s/n): ");

    if (playAgain && playAgain.toLowerCase() === "s") {
        startGame();
    } else {
        console.log("Gracias por jugar.");
        rl.close();
    }
}

startGame();