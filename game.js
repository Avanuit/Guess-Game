const RandomNumber = Math.floor(Math.random() * 10) + 1;

let Attempt;
let AttemptNumber = 0;

alert("Bienvenido al juego de adivinar el número.");
alert("Estoy pensando en un número entre 1 y 10.");

do {
    Attempt = parseInt(prompt("Ingresa tu número (1-10):"));

    if (isNaN(Attempt) || Attempt < 1 || Attempt > 10) {
        alert("Por favor ingresa un número válido entre 1 y 10.");
        continue; // No cuenta como intento válido
    }

    AttemptNumber++;

    let calc = Math.abs(RandomNumber - Attempt);

    if (calc === 0) {
        alert(`Correcto. Adivinaste el número en ${AttemptNumber} intentos.`);
    } else if (calc === 1) {
        alert("Muy caliente.");
    } else if (calc <= 3) {
        alert("Caliente.");
    } else {
        alert("Frío.");
    }

    if (Attempt !== RandomNumber) {
        if (Attempt < RandomNumber) {
            alert("El número es mayor.");
        } else {
            alert("El número es menor.");
        }
    }

} while (Attempt !== RandomNumber);
