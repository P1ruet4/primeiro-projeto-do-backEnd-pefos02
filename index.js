
const { resolveSoa } = require('dns')
const express = require('express')

//iniciando express
const app = express()
//definindo a porta do site
const port = 5001

const path =require('path')
const caminho = path.join(__dirname, "views")

const userRoutes = require()

app.get("/home", (req,res) => {
    res.status(200)
    res.sendFile(`${caminho}/index.html`)
})
app.use((req,res) => {
    res.status(404)
    res.sendFile(`${caminho}/404.html`)
})
//primeira rota com requisição e resposta
//  app.get("/", (red,res) => {

//      res.status(200).send("Parabens meu amigos!")
//  })
//segunda rota com requisição e resposta
app.get("/poke", (red,res) => {

    res.status(200)
    res.send("Swampert")
})
//iniciando o servidor
app.listen(port, () => {
    console.log(`servidor rodando em http://localhost:${port}`)
})
