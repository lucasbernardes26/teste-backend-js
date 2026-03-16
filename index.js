const express = require("express")
const app = express()
app.use(express.json())

const controller = require("./controller/controller.js");
app.use("/api", controller)

const PORT = 3030;

app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`)
})

app.post('/newUser', async (req,res) =>{
    try {
        const dataUser = req.body;
        const newId = await userService.addUser(dataUser);

        res.status(201).json({
            mensagem:"Usuário criado com sucesso!",
            id: newId
        });
    } catch (error) {
        res.status(400).json({erro: error.message});
    }
})