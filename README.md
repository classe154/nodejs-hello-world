# 🚀 NodeJS Hello World con IA (LangChain + Claude)

Benvenuto in questo progetto didattico! Qui imparerai i concetti fondamentali di **Node.js** mentre costruisci un'applicazione che interagisce con l'IA.

## 📚 Indice

1. [Cos'è Node.js?](#cosè-nodejs)
2. [Prerequisiti](#prerequisiti)
3. [Concetti teorici](#concetti-teorici)
4. [Setup del progetto](#setup-del-progetto)
5. [Eseguire gli esempi](#eseguire-gli-esempi)
6. [Spiegazione del codice](#spiegazione-del-codice)
7. [Comandi disponibili](#comandi-disponibili)

---

## Cos'è Node.js?

**Node.js** è un runtime JavaScript che ti permette di eseguire codice JavaScript **fuori dal browser**, direttamente sul tuo computer. Con Node.js puoi:

- ✅ Creare applicazioni server-side
- ✅ Leggere e scrivere file
- ✅ Gestire variabili d'ambiente
- ✅ Usare librerie esterne (moduli npm/pnpm)
- ✅ Fare richieste a API esterne (come Claude IA)

**Perché impararlo?** Perché JavaScript non è più solo per il browser — è diventato un linguaggio general-purpose!

---

## Prerequisiti

### ✅ Cosa ti serve installare

1. **Node.js** (versione 16+)
   - Scarica da: https://nodejs.org/
   - Verifica l'installazione: `node --version`

2. **pnpm** (Package Manager)
   - Usiamo `pnpm` nel corso (è più veloce di npm)
   - Se non ancora installato, usa **Volta**: `volta install pnpm`
   - Oppure scarica da: https://pnpm.io/

3. **Editor di codice** (VS Code consigliato)

4. **Chiave API di Claude (Anthropic)**
   - Vai su: https://console.anthropic.com/
   - Crea una chiave API
   - La inserisci nel file `.env` (vedi Setup)

---

## Concetti teorici

### 1️⃣ Variabili d'Ambiente

Le **variabili d'ambiente** sono dati che il tuo programma legge dal sistema operativo. Usiamo il file `.env` per non mettere **secrets** (come password e API key) direttamente nel codice.

```bash
# Esempio di .env
CLAUDE_API_KEY=sk-ant-xxxxxxxx
NOME_UTENTE=Samuel
```

In Node.js accedi così:
```javascript
const apiKey = process.env.CLAUDE_API_KEY;
console.log(apiKey); // sk-ant-xxxxxxxx
```

**Perché?** 
- ✅ La chiave API rimane privata (non la condividi su GitHub)
- ✅ Diversi ambienti (locale, test, production) hanno configurazioni diverse

### 2️⃣ package.json e gli Script

Il file `package.json` è il "cuore" del progetto. Contiene:
- **nome e versione** del progetto
- **dipendenze** (librerie che usi)
- **script** (comandi che esegui)

#### La sezione `scripts`

La sezione `scripts` in `package.json` ti permette di definire comandi personalizzati che poi esegui con `pnpm run`. È utile per:

1. **Automatizzare compiti ripetitivi** — invece di scrivere lunghi comandi, scrivi uno script breve
2. **Ricordare comandi complessi** — se dimentichi il comando, guardi il package.json
3. **Consistenza** — tutti eseguono lo stesso comando, nessuna variazione

Esempio:
```json
{
  "scripts": {
    "start": "node --env-file=.env main.js",
    "watch": "node --watch --env-file=.env main.js",
    "example:01": "node examples/01-hello-world.js"
  }
}
```

Per eseguire uno script, usi:
```bash
pnpm run start      # Esegue: node --env-file=.env main.js
pnpm run watch      # Esegue: node --watch --env-file=.env main.js
pnpm run example:01 # Esegue: node examples/01-hello-world.js
```

**Vantaggi:**
- ✅ Comandi più brevi da ricordare
- ✅ Non devi ripetere flag complesse (come `--env-file=.env`)
- ✅ Se cambia il comando, lo cambi in un solo posto

### 3️⃣ process.argv — Parametri da riga di comando

`process.argv` è un array che contiene gli argomenti passati a Node.js dalla riga di comando.

```bash
node main.js ciao mondo
```

In `main.js`:
```javascript
console.log(process.argv);
// Output: [
//   '/usr/bin/node',           // [0] percorso di node
//   '/home/user/main.js',      // [1] percorso dello script
//   'ciao',                     // [2] primo argomento
//   'mondo'                     // [3] secondo argomento
// ]
```

**A cosa serve?**
- ✅ Passare parametri al programma da terminale
- ✅ Creare programmi interattivi via CLI (Command Line Interface)
- ✅ Leggere comandi e opzioni

Vedi l'esempio `04-process-argv.js` per un'applicazione pratica!

---

## Setup del progetto

### 📁 Step 1: Crea una cartella per il progetto

**Su Linux/macOS:**
```bash
mkdir nodejs-hello-world
cd nodejs-hello-world
```

**Su Windows (CMD):**
```cmd
mkdir nodejs-hello-world
cd nodejs-hello-world
```

**Su Windows (PowerShell):**
```powershell
New-Item -ItemType Directory -Name nodejs-hello-world
cd nodejs-hello-world
```

### 📦 Step 2: Inizializza il progetto con pnpm

**Su Linux/macOS:**
```bash
pnpm init --init-type=module
```

**Su Windows (CMD o PowerShell):**
```bash
pnpm init --init-type=module
```

*Il flag `--init-type=module` dice a Node.js di usare il sistema moderni di import/export (ES6), che è lo standard moderno.*

### 🔑 Step 3: Configura la chiave API

Crea un file `.env` copiando `.env.example`:

**Su Linux/macOS:**
```bash
cp .env.example .env
```

**Su Windows (CMD):**
```cmd
copy .env.example .env
```

**Su Windows (PowerShell):**
```powershell
Copy-Item .env.example -Destination .env
```

Apri `.env` e inserisci la tua chiave Claude:
```env
CLAUDE_API_KEY=sk-ant-xxxxxxxx  # Sostituisci con la tua vera chiave
```

### 📥 Step 4: Installa le dipendenze

```bash
pnpm install
```

Questo scarica tutte le librerie nel file `package.json` nella cartella `node_modules/`.

---

## Eseguire gli esempi

Questo progetto contiene 4 esempi **progressivi** che puoi eseguire uno alla volta. Per ogni esempio c'è uno script corrispondente in `package.json`.

### Esempio 1: Hello World (FACILE)
```bash
pnpm run example:01
```
**Output:** `Hello, World!` — Il tuo primo programma Node.js!

**Cosa impari:** La riga più semplice di Node.js.

---

### Esempio 2: Variabili d'Ambiente (FACILE)
```bash
pnpm run example:02
```
**Output:** I valori dal tuo file `.env`

**Cosa impari:** 
- Come accedere alle variabili d'ambiente
- Cosa succede se manca una variabile

---

### Esempio 3: LangChain e API Claude (AVANZATO)
```bash
pnpm run example:03
```
**Output:** Una domanda all'IA con una mucca ASCII art

**Cosa impari:**
- Come fare una richiesta a un'API esterna
- Come gestire le risposte con `.then()`

---

### Esempio 4: process.argv (MEDIO)
```bash
pnpm run example:04 "ciao" "mondo"
```
**Output:** Vedi come il programma legge i parametri da terminale

**Cosa impari:**
- Come passare argomenti da riga di comando
- Come accedere a questi argomenti con `process.argv`
- Uso pratico per programmi interattivi

---

## Spiegazione del codice

Ecco il **main.js** spiegato riga per riga:

```javascript
// ========== IMPORTS ==========
import { cowsay } from 'cowsayjs';
// Importiamo "cowsay" dalla libreria cowsayjs
// cowsay è una funzione che prende un testo e lo mette dentro una "mucca ASCII"

import { ChatAnthropic } from '@langchain/anthropic';
// Importiamo ChatAnthropic dalla libreria langchain
// Ci permette di comunicare con il modello Claude

import { HumanMessage, SystemMessage } from 'langchain';
// HumanMessage = il messaggio dell'utente
// SystemMessage = istruzioni su come deve comportarsi Claude

// ========== VARIABILI D'AMBIENTE ==========
const variabiliEnv = process.env;
// Accediamo all'oggetto che contiene TUTTE le variabili d'ambiente

const CLAUDE_API_KEY = variabiliEnv.CLAUDE_API_KEY;
// Estraiamo la chiave API dal nostro file .env
// Questa chiave autorizza le richieste a Claude

// ========== CONFIGURAZIONE DEL MODELLO ==========
const model = new ChatAnthropic({
    model: 'claude-sonnet-4-6',  // Il modello di IA che usiamo
    apiKey: CLAUDE_API_KEY        // La chiave segreta che autorizza la richiesta
});

// ========== RICHIESTA ALL'API (ASINCRONIA) ==========
model.invoke([
    // Creiamo un array di messaggi per Claude
    
    new SystemMessage("Ciao sei una mucca con una vena comica, ricordati di muggire sempre"),
    // SystemMessage = istruzioni a Claude su come comportarsi
    // In questo caso: sii una mucca comica che muggisce
    
    new HumanMessage('Mi dici una barzelletta?')
    // HumanMessage = la domanda dell'utente
    
]).then(aiResponse => {
    // .then() = "Quando la risposta arriva, fai questo:"
    // aiResponse contiene la risposta di Claude
    
    console.log(cowsay(aiResponse.content));
    // Prendiamo il testo della risposta e lo passiamo a cowsay
    // Cowsay lo trasforma in ASCII art della mucca
});
```

### 🔄 Cosa accade quando esegui il programma?

1. **Import** → Carica le librerie
2. **Variabili d'ambiente** → Legge la chiave API dal `.env`
3. **Configurazione** → Prepara Claude per la richiesta
4. **Richiesta** → Invia i messaggi a Claude
5. **Attesa** → Il programma aspetta la risposta
6. **Risposta** → Quando arriva, cowsay la trasforma in arte ASCII
7. **Output** → Vedi la mucca che risponde!

---

## Comandi disponibili

Nel file `package.json` abbiamo definito script per diverse operazioni:

### `pnpm run start`
```bash
pnpm run start
```
- Esegue `main.js` **una sola volta**
- Carica il file `.env` grazie a `--env-file=.env`
- Aspetta una risposta da Claude, poi esce

### `pnpm run watch`
```bash
pnpm run watch
```
- Esegue `main.js` **e lo ricarica automaticamente** quando cambi il file
- Perfetto per lo sviluppo/debug
- Premi `Ctrl+C` per fermare

### `pnpm run example:01` ... `pnpm run example:04`
```bash
pnpm run example:01  # Hello World
pnpm run example:02  # Variabili d'ambiente
pnpm run example:03  # Claude API
pnpm run example:04  # process.argv
```
Eseguono i singoli file di esempio per imparare passo-passo.

---

## 🆘 Troubleshooting

### ❌ Errore: "CLAUDE_API_KEY is undefined"
**Soluzione:** Controlla di aver creato il file `.env` e inserito la chiave API.

### ❌ Errore: "Cannot find module 'cowsayjs'"
**Soluzione:** Esegui `pnpm install` per scaricare le dipendenze.

### ❌ Errore: "Cannot find 'main.js'"
**Soluzione:** Assicurati di eseguire il comando dalla cartella del progetto.

### ❌ Niente output dopo aver lanciato il programma
**Soluzione:** Aspetta qualche secondo — Claude è lento! Se aspetti troppo, la connessione potrebbe scadere.

### ❌ Errore: "pnpm: command not found"
**Soluzione:** Installa pnpm con Volta: `volta install pnpm`

---

## 📖 Risorse aggiuntive

- [Documentazione Node.js](https://nodejs.org/en/docs/)
- [Documentazione pnpm](https://pnpm.io/)
- [LangChain Documentation](https://langchain.com/)
- [Anthropic Claude Documentation](https://docs.anthropic.com/)
- [Volta - Node version manager](https://docs.volta.sh/)

---

**Buon apprendimento! 🚀**
