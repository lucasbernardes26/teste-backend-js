const express = require('express');
const app = express.Router();

const userService = require('../service/userService');

app.get("/inicio", (req, res) =>{
    res.send("PÁGINA INICIAL")
})

app.get('/users', async (req,res) =>{

    try {
        const usuarios = await userService.usersList();

        res.json({usuarios:usuarios});
    } catch (error) {
        console.log('Erro: ', error.message);
        res.status(500).json({mensagem: "Erro interno"})
    }
})

app.post('/newUser', async (req,res) =>{
    try {
        const data = req.body;

        const newId = await userService.addUser(data);

        res.status(201).json({
            mensagem:"Usuário criado com sucesso!",
            id: newId
        });
    } catch (error) {
        res.status(400).json({erro: error.message});
    }
})

app.put('/usuarios/:id', async (req, res) => {
    try {
        // Extraímos o ID do URL
        const id = req.params.id;
        
        // Extraímos os novos dados do JSON enviado no Postman
        const dados = req.body;
        
        await userService.modifyUser(id, dados);
        
        res.status(200).json({ mensagem: "Utilizador atualizado com sucesso!" });
    } catch (erro) {
        // Se for o erro de "não encontrado", podemos devolver um status 404
        if (erro.message.includes("não encontrado")) {
            res.status(404).json({ erro: erro.message });
        } else {
            res.status(400).json({ erro: erro.message });
        }
    }
});


module.exports = app