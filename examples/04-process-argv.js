// ========================================
// ESEMPIO 5: process.argv - Parametri da riga di comando
// ========================================

// process.argv è un array che contiene i parametri passati da terminale
// Utile per creare programmi interattivi che leggono input dall'utente

console.log("=== Accesso ai parametri di riga di comando ===\n");

// process.argv è un array che contiene:
// [0] = percorso di Node.js
// [1] = percorso dello script
// [2+] = parametri che passi da terminale

console.log("Array completo process.argv:");
console.log(process.argv);
console.log("");

// Estraiamo i parametri interessanti (da indice 2 in poi)
const parametri = process.argv.slice(2);

console.log(`✓ Numero di parametri ricevuti: ${parametri.length}`);
console.log(`✓ Parametri: ${parametri.join(", ")}`);
console.log("");

// Se non ci sono parametri, mostriamo un messaggio utile
if (parametri.length === 0) {
    console.log("⚠ Non hai passato nessun parametro!");
    console.log("");
    console.log("Prova così:");
    console.log("  pnpm run example:05 ciao mondo");
    console.log("  pnpm run example:05 nome=Samuel eta=25");
    console.log("");
} else {
    // Se ci sono parametri, li mostriamo uno per uno
    console.log("📋 Parametri ricevuti:");
    parametri.forEach((param, indice) => {
        console.log(`  ${indice + 1}. ${param}`);
    });
    console.log("");

    // Esempio pratico: salutare l'utente se il primo parametro è un nome
    const primoParametro = parametri[0];
    console.log(`👋 Ciao, ${primoParametro}!`);
}

// ========================================
// CASI D'USO DI process.argv:
//
// 1. Programmi CLI (Command Line Interface)
//    Esempio: npm install --save lodash
//    node mio-script.js --save lodash
//
// 2. Passare configurazioni
//    node app.js production
//    node app.js development
//
// 3. Nomi di file o percorsi
//    node leggi-file.js ./mio-file.txt
//
// 4. Opzioni multiple
//    node crea-utente.js --nome=Samuel --email=samuel@example.com
//
// ========================================
// Per eseguire questo file:
// pnpm run example:05
// pnpm run example:05 parametro1 parametro2 parametro3
// pnpm run example:05 "Ciao Mondo"
// ========================================
