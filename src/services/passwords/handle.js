import permittedCharacters from "./utils/permitted-characters.js"

async function handle() {

    let character = await permittedCharacters()
    let password = ""

    const passwordLength = Number(process.env.PASSWORD_LENGTH)


    let index
    for (let i = 0; i < passwordLength; i++) {
        index = Math.floor(Math.random() * character.length)
        password += character[index]
    }

    return password
}

export default handle