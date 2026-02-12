const RandomNumber = Math.floor(Math.random() * 10) + 1;

let Attempt;
let AttemptNumber = 0;

alert("¡Bienvenido al juego de adivinar el número!");
alert("Estoy pensando en un número entre 1 y 10...");

do {
    Attempt = parseInt(prompt("Ingresa tu número:"));
    AttemptNumber++;

    if (isNaN(Attempt)) {
        alert("Por favor ingresa un número válido.");
        continue;
    }

    let calc = Math.abs(RandomNumber - Attempt);

    if (calc === 0) {
        alert(`¡Correcto! Adivinaste el número en ${AttemptNumber} intentos.`);
    } else if (calc === 1) {  
        alert("¡Muy caliente!");
    } else if (calc <= 3) {   
        alert("Caliente");
    } else {
        alert("Frío");
    }

} while (Attempt !== RandomNumber);
