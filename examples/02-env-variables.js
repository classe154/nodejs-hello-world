// ========================================
// ESEMPIO 2: Variabili d'Ambiente
// ========================================

// In Node.js, accediamo alle variabili d'ambiente tramite process.env
// process è un oggetto globale che contiene info su Node.js e il sistema

console.log("=== Accesso alle variabili d'ambiente ===\n");

// Leggiamo la chiave API da .env
const claudeApiKey = process.env.CLAUDE_API_KEY;

// Controlliamo se la variabile esiste
if (claudeApiKey) {
    console.log("✅ CLAUDE_API_KEY trovata!");
    console.log("Primi 10 caratteri:", claudeApiKey.substring(0, 10) + "...");
} else {
    console.log("❌ CLAUDE_API_KEY NON trovata!");
    console.log("Assicurati di:");
    console.log("1. Creare il file .env");
    console.log("2. Aggiungere: CLAUDE_API_KEY=sk-ant-xxxxxxxx");
    console.log("3. Eseguire con: node --env-file=.env examples/02-env-variables.js");
}

// Mostriamo TUTTE le variabili d'ambiente disponibili
console.log("\n=== Tutte le variabili d'ambiente ===");
console.log(process.env);

// ========================================
// Per eseguire questo file:
// node --env-file=.env examples/02-env-variables.js
//
// Oppure passa una variabile direttamente dal terminale:
// NOME=Samuel node examples/02-env-variables.js
// ========================================
