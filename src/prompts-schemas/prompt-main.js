import chalk from "chalk"

const promptSchemaMain = [{
    name: "select",
    description: chalk.yellow("Faça sua escolha: [1] QR Code [2] Password"),
    pattern: /^[1-2]+$/,
    message: chalk.red("Erro: Escolha apenas entre [1] e [2]."),
    require: true
}]

export default promptSchemaMain