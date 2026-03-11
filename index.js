const express = require("express")
const app = express()
const controller = require("./controller/controller.js");

app.use("/api", controller)

const PORT = 3030;

app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`)
})

app.get('/', (req,res) =>{
    res.send("Olá mundo")
})

app.get('/saudacao/:nome', (req,res) =>{
    const nome = req.params.nome
    res.send(`Olá, ${nome}`)
})

// app.get('/lista-usuarios', (req,res) => {
//     res.json({usuarios: [{nome:"lucas", idade:22, cidade: "Rio de Janeiro"}, {nome:"gege", idade:22, cidade: "Rio de Janeiro"}]})
// })x

app.get('/usuario/:nome/:idade', (req,res) =>{
    const nome = req.params.nome;
    const idade = req.params.idade;

    res.json({usuario: {nome, idade}})
})