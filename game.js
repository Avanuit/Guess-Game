const RandomNumber = Math.floor(Math.random() * 10) + 1;

let Attempt;
let AttemptNumber = 0;
const maxAttempts = 5;

alert("Bienvenido al juego de adivinar el número.");
alert("Estoy pensando en un número entre 1 y 10.");
alert(`Tienes un máximo de ${maxAttempts} intentos. Escribe 0 si deseas rendirte.`);

do {
    Attempt = parseInt(prompt("Ingresa tu número (1-10):"));

    if (isNaN(Attempt)) {
        alert("Por favor ingresa un número válido.");
        continue;
    }

    if (Attempt === 0) {
        alert(`Te rendiste. El número era ${RandomNumber}.`);
        break;
    }

    if (Attempt < 1 || Attempt > 10) {
        alert("El número debe estar entre 1 y 10.");
        continue;
    }

    AttemptNumber++;

    let calc = Math.abs(RandomNumber - Attempt);

    if (calc === 0) {
        alert(`Correcto. Adivinaste el número en ${AttemptNumber} intentos.`);
        break;
    } else if (calc === 1) {
        alert("Muy caliente.");
    } else if (calc <= 3) {
        alert("Caliente.");
    } else {
        alert("Frío.");
    }

    if (Attempt < RandomNumber) {
        alert("El número es mayor.");
    } else {
        alert("El número es menor.");
    }

} while (AttemptNumber < maxAttempts);

if (Attempt !== RandomNumber && AttemptNumber >= maxAttempts) {
    alert(`Has alcanzado el límite de intentos. El número era ${RandomNumber}.`);
}
