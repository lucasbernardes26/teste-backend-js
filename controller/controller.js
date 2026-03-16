const express = require('express');
const app = express.Router();

const userService = require('../service/userService');

app.get("/inicio", (req, res) =>{
    res.send("PÁGINA INICIAL")
})

app.get('/users', async (req,res) =>{

    try {
        const users = await userService.usersList();

        res.json({users:users});
    } catch (error) {
        console.log('Erro: ', error.message);
        res.status(500).json({message: "Erro interno"})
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

app.put('/users/:id', async (req, res) => {
    try {
       
        const id = req.params.id;

        console.log(id)
        
        const data = req.body;
        
        await userService.modifyUser(id, data);
        
        res.status(200).json({ mensagem: "Utilizador atualizado com sucesso!"});
    } catch (erro) {
        
        if (erro.message.includes("não encontrado")) {
            res.status(404).json({ erro: erro.message });
        } else {
            res.status(400).json({ erro: erro.message });
        }
    }
});


module.exports = app