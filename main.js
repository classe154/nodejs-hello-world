// ========================================
// PROGETTO PRINCIPALE: NodeJS + LangChain + Claude + Cowsay
// ========================================
// Questo progetto dimostra come:
// 1. Accedere a variabili d'ambiente
// 2. Comunicare con un API esterno (Claude)
// 3. Gestire le risposte con .then()

import { cowsay } from 'cowsayjs';
// cowsayjs = libreria che crea output "ASCII art" (una mucca che parla)

import { ChatAnthropic } from '@langchain/anthropic';
// ChatAnthropic = interfaccia LangChain per comunicare con Claude

import { HumanMessage, SystemMessage } from 'langchain';
// HumanMessage = il messaggio dell'utente
// SystemMessage = istruzioni su come Claude deve comportarsi

// ========================================
// SEZIONE 1: VARIABILI D'AMBIENTE
// ========================================

// process.env = oggetto globale che contiene le variabili d'ambiente
// Queste vengono caricate dal file .env grazie a: node --env-file=.env
const variabiliEnv = process.env;

// Estraiamo la chiave API
const CLAUDE_API_KEY = variabiliEnv.CLAUDE_API_KEY;

console.log("🚀 Avvio del programma...");
console.log("📝 Chiave API caricata da .env");

// ========================================
// SEZIONE 2: CONFIGURAZIONE DEL MODELLO CLAUDE
// ========================================

const model = new ChatAnthropic({
    model: 'claude-sonnet-4-6',  // Il modello IA che usiamo
    apiKey: CLAUDE_API_KEY        // La chiave segreta
});

// ========================================
// SEZIONE 3: RICHIESTA ALL'API
// ========================================

console.log("💬 Invio della richiesta a Claude...");

model.invoke([
    // SystemMessage = personaggi/istruzioni per Claude
    new SystemMessage("Ciao sei una mucca con una vena comica, ricordati di muggire sempre"),

    // HumanMessage = la domanda/richiesta dell'utente
    new HumanMessage('Mi dici una barzelletta?')

]).then(aiResponse => {
    // Quando la risposta arriva, esegui questo codice
    console.log("✅ Risposta ricevuta!");
    console.log(""); // Riga vuota per leggibilità

    // aiResponse.content = il testo della risposta
    // cowsay() = trasforma il testo in ASCII art della mucca
    console.log(cowsay(aiResponse.content));

}).catch(error => {
    // Se c'è un errore, lo gestiamo qui
    console.error("❌ Errore:", error.message);
});

console.log("(Aspetto la risposta da Claude...)");
