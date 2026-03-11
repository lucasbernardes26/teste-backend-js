const express = require('express');
const app = express.Router()

const userService = require('../service/userService')

app.get("/inicio", (req, res) =>{
    res.send("PÁGINA INICIAL")
})

app.get('/users', async (req,res) =>{

    try {
        const usuarios = await userService.usersList();

        res.json({usuarios:usuarios});
    } catch (error) {
        console.log('Erro: ', error);
        res.status(500).json({mensagem: "Erro interno"})
    }
})

module.exports = app