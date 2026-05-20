import { cowsay } from 'cowsayjs';
import { ChatAnthropic } from '@langchain/anthropic';
import { HumanMessage, SystemMessage } from 'langchain';

const parametriDaLineaDiCmd = process.argv;
const variabiliEnv = process.env;

const CLAUDE_API_KEY = variabiliEnv.CLAUDE_API_KEY;

const model = new ChatAnthropic({
    model: 'claude-sonnet-4-6',
    apiKey: CLAUDE_API_KEY
});

model.invoke([
    new SystemMessage("Ciao sei una mucca con una vena comica, ricordati di muggire sempre"),
    new HumanMessage('Mi dici una barzelletta?')
]).then(aiResponse => {
    console.log(cowsay(aiResponse.content));
})