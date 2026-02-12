function startGame() {
    alert("Bienvenido al juego definitivo de adivinar el número.");

    let difficulty = prompt(
        "Elige dificultad:\n1 - Fácil (1-10, 5 intentos)\n2 - Medio (1-50, 7 intentos)\n3 - Difícil (1-100, 10 intentos)"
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
            alert("Dificultad inválida. Se seleccionará modo Fácil por defecto.");
            maxNumber = 10;
            maxAttempts = 5;
    }

    const secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    let currentAttempts = 0;
    let hasGuessed = false;

    alert(`Estoy pensando en un número entre 1 y ${maxNumber}.`);
    alert(`Tienes ${maxAttempts} intentos. Escribe 0 para rendirte.`);

    while (currentAttempts < maxAttempts) {
        let userInput = prompt(`Intento ${currentAttempts + 1} de ${maxAttempts}. Ingresa tu número:`);

        if (userInput === null) {
            alert("Juego cancelado.");
            return;
        }

        let userGuess = parseInt(userInput);

        if (isNaN(userGuess)) {
            alert("Debes ingresar un número válido.");
            continue;
        }

        if (userGuess === 0) {
            alert(`Te rendiste. El número era ${secretNumber}.`);
            break;
        }

        if (userGuess < 1 || userGuess > maxNumber) {
            alert(`El número debe estar entre 1 y ${maxNumber}.`);
            continue;
        }

        currentAttempts++;

        let difference = Math.abs(secretNumber - userGuess);

        if (difference === 0) {
            let score = (maxAttempts - currentAttempts + 1) * 10;
            alert(`Correcto. Adivinaste el número en ${currentAttempts} intentos.`);
            alert(`Tu puntaje es: ${score} puntos.`);
            hasGuessed = true;
            break;
        } else if (difference <= Math.floor(maxNumber * 0.05)) {
            alert("Muy caliente.");
        } else if (difference <= Math.floor(maxNumber * 0.15)) {
            alert("Caliente.");
        } else {
            alert("Frío.");
        }

        if (userGuess < secretNumber) {
            alert("El número es mayor.");
        } else {
            alert("El número es menor.");
        }
    }

    if (!hasGuessed && currentAttempts >= maxAttempts) {
        alert(`Has perdido. El número era ${secretNumber}.`);
    }

    let playAgain = prompt("¿Quieres jugar nuevamente? (s/n)");

    if (playAgain && playAgain.toLowerCase() === "s") {
        startGame();
    } else {
        alert("Gracias por jugar.");
    }
}

startGame();
