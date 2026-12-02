// 1. Lista de participantes (viene de otro archivo)
const participantes = require("./participantes.js");

// 2. Revolver la lista al azar (Fisher-Yates)
function Revolver(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

// 3. Revisar que nadie le regale a alguien de su misma casa
function esValido(circulo) {
    for (let i = 0; i < circulo.length; i++) {
        const daRegalo = circulo[i];
        const recibeRegalo = circulo[(i + 1) % circulo.length];

        if (daRegalo.casa === recibeRegalo.casa) {
            return false;
        }
    } 

    return true;
}

// 4. Revolver y reintentar hasta encontrar un sorteo válido
let circulo = Revolver(participantes);
let intentos = 1;

while (!esValido(circulo)) {
    circulo = Revolver(participantes);
    intentos++;
}

console.log(`✅ Sorteo válido encontrado en ${intentos} intentos`);

// 5. Guardar a quien le regala cada persona
const asignaciones = {};

for (let i = 0; i < circulo.length; i++) {
    const daRegalo = circulo[i];
    const recibeRegalo = circulo[(i + 1) % circulo.length];
    asignaciones[daRegalo.nombre] = recibeRegalo.nombre;
} 

// 6. Convertir "de|para" en un código para el enlace
function codificar(de, para) {
        return Buffer.from(`${de}|${para}`).toString("base64url");
}

// 7. Imprimir un enlace por persona, en el orden de la lista original
const URL_PAGINA = "https://jcvidriales.github.io/intercambio-navideno/";

console.log("\n🎁 Enlaces para mandar por WhatsApp:\n");

for (const persona of participantes) {
    const para = asignaciones[persona.nombre];
    const enlace = `${URL_PAGINA}?c=${codificar(persona.nombre, para)}`;
    console.log(`${persona.nombre}: ${enlace}`);
}