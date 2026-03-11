const userRepository = require('../repository/userRepository');

async function usersList(){
    const usuarios = await userRepository.searchUsers();
    return usuarios;

}

module.exports = {usersList}