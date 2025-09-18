const express = require ("express")

const roteador = express.Router()

const userController = require("../controllers/useController")

roteador.get("/login", userController.formLogin)
roteador.post("/login", userController.loginUsuario)


module.exports = roteador