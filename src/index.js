import prompt from "prompt"
import promptSchemaMain from "./prompts-schemas/prompt-main.js"
import createQRCode from "./services/qrcode/create.js"
import createPassword from "./services/passwords/create.js"
import chalk from "chalk"

async function main() {
    prompt.get(promptSchemaMain, async (err, choice) => {
        if (err) {
            console.log(chalk.red("Erro!"))
        }

        if (choice.select == 1) {
            await createQRCode()
        }
        if (choice.select == 2) {
            await createPassword()
        }
    })

    prompt.start()
}

main()