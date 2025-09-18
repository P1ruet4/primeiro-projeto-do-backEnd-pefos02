const path = require("path")

const userModel = require("../models/userModel")

module.exports = {

    formLogin : (req,res) => { },

    loginUsuario : (req,res) => { 
    res.status(200)
    res.send("login")
 }
 loginUsuario : (req,res) => {
    const {usuario, senha} =req.body
    const logado = userModel.login(usuario,senha)

    if (!logado){
        return res.status(401).json({mensagem: "ó Usuario ou senha invalidados"})
    }
    else {
        res.json({mensagem: "Login efetuado com sucesso"})
    }
 }
}