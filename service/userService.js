const userRepository = require('../repository/userRepository');

async function usersList(){
    const users = await userRepository.searchUsers();
    return users;

}

async function addUser(userData){
    if(!userData.name || !userData.age){
        throw new Error (console.log("Os campos nome e idade são obrigatórios."));
    }

        const newId = await userRepository.createUser(
            userData.name,
            userData.age,
            userData.city
        )
        return newId;
}

async function modifyUser(userId, userData){
    if(!id){
        throw new Error(console.log('O ID do utilizador é obrigatório para atualização'))
    }
    if(!userData.nome || userData.idade){
        throw new Error(console.log('Os campos nome e idade são obrigatórios!'))
    }
    const linhasAfetadas = await userRepository.updateUser(
        id, 
        dadosUsuario.nome, 
        dadosUsuario.idade, 
        dadosUsuario.cidade
    );

    if (linhasAfetadas === 0) {
        throw new Error("Utilizador não encontrado na base de dados.");
    }
    
    return true;
}

module.exports = {usersList, addUser, modifyUser}