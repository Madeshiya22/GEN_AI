import { invokeAI } from "./ai.js";
import readline from "readline/promises"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const messages = []

while (true) {

    const userInput = await rl.question("You: ")

    messages.push({
        role: 'user',
        content: userInput
    })

    const response = await invokeAI(messages)

    const aiMessage = response.messages[response.messages.length - 1].content
    
    console.log("AI: " + aiMessage)

    messages.push({
        role: 'assistant',
        content: aiMessage
    })

}