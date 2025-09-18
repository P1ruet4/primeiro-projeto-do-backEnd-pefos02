const db = require("../data/db.json")

let usuarios = db.usuarios

module.exports ={

    login : () => {
        let logado = listaUsuarios.find ( (user) =>{user.email === usuario && user.senha === senha}) || null

        return logado
    }
}