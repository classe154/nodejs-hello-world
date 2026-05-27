// ========================================
// ESEMPIO 4: LangChain + Claude API (Asincronia)
// ========================================

import { ChatAnthropic } from '@langchain/anthropic';
import { HumanMessage, SystemMessage } from 'langchain';

console.log("=== Richiesta a Claude via LangChain ===\n");

// Leggiamo la chiave API dalla variabile d'ambiente
const claudeApiKey = process.env.CLAUDE_API_KEY;

if (!claudeApiKey) {
    console.log("❌ Errore: CLAUDE_API_KEY non trovata!");
    console.log("Crea il file .env e aggiungi la chiave.");
    process.exit(1);
}

console.log("📡 Invio della richiesta a Claude...\n");

// Creiamo un'istanza del modello Claude
const model = new ChatAnthropic({
    model: 'claude-sonnet-4-6',  // Usiamo il modello Sonnet
    apiKey: claudeApiKey          // Autorizziamo con la nostra chiave
});

// Inviamo una richiesta a Claude
// .invoke() ritorna una "Promise" - non il risultato immediato
// Usiamo .then() per gestire il risultato quando arriva
model.invoke([
    // SystemMessage = istruzioni a Claude
    new SystemMessage("Sei un assistente amichevole e educativo."),

    // HumanMessage = domanda dell'utente
    new HumanMessage("Dimmi 3 concetti importanti di Node.js in una riga")

]).then(aiResponse => {
    // Quando la risposta arriva, questo codice si esegue

    console.log("✅ Risposta ricevuta!\n");
    console.log("--- RISPOSTA DI CLAUDE ---");
    console.log(aiResponse.content);
    console.log("--- FINE RISPOSTA ---");

}).catch(error => {
    // Se c'è un errore, lo mostriamo
    console.error("❌ Errore:", error.message);
});

// IMPORTANTE: Questo console.log() si esegue PRIMA della risposta
// Perché? Perché model.invoke() è asincrono!
console.log("(Aspetto la risposta da Claude...)");

// ========================================
// Cos'è una Promise e async?
//
// Quando fai una richiesta a un API, il server impiega tempo a rispondere.
// Node.js NON aspetta bloccato - continua a eseguire altri codici.
// Quando la risposta arriva, il .then() si attiva.
//
// Sequenza:
// 1. Invia richiesta a Claude
// 2. Stampa "(Aspetto la risposta...)"
// 3. Aspetta...
// 4. Risposta arriva
// 5. Esegui il .then()
// 6. Stampa la risposta
//
// Per eseguire questo file:
// node --env-file=.env examples/04-langchain-api.js
// ========================================
