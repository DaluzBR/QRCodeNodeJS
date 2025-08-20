import chalk from "chalk";
import qr from "qrcode-terminal"

async function handle(err, result) {

    if (err) {
        console.log(chalk.red("Erro: Um erro imprevisto ocorreu na aplicação!"))
        return
    }

    const isSmall = result.type == 2

    qr.generate(
        result.link,
        { small: isSmall },
        (qrcode) => {
            console.log(chalk.green("QR Code gerado com sucesso!"))
            console.log(chalk.yellowBright.bgBlack(qrcode))
            console.log(`${chalk.green(`Link:`)} ${chalk.cyanBright(`${result.link}`)}`)
        }
    )

} export default handle