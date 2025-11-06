const User = require('../models/user.models');

const getAllUsers = async(req, res) => {
    try{
        const users = await User.find({});
        res.status(200).json(users);
    } 
    catch (error){
        res.status(500).json({message: 'error when adding user', error});
    }
}

const createUser = async(req, res) => {
    try{
        const userData = req.body;
        const nuevoUsuario = await User.create(userData);
        res.status(201).json(nuevoUsuario);
    } 
    catch (error){
        res.status(500).json({message: 'error when creating user', error});
    }
}

const deleteUser = async(req, res) => {
    try{
        const {id} = req.params;
        const usuario = await User.find({_id: id});
        if(!usuario){
            return res.status(404).json({message: 'User not found'});
        }
        const usuarioEliminado = await User.deleteOne({_id: id});
        res.status(200).json({message: 'User deleted successfully', usuarioEliminado});
    }
    catch (error){
        res.status(500).json({message: 'error when deleting user', error});
    }
}

const updateUser = async(req, res) => {
    try{
        const {id} = req.params;
        const {data} = req.body;
        const usuario =  await User.find({_id: id});
        if(!usuario){
            return res.status(404).json({message: 'User not found'});
        }
        const usuarioActualizado = await User.findByIdAndUpdate(id, data);
        res.status(200).json({message: 'User updated successfully', usuarioActualizado});
    }
    catch (error){
        res.status(500).json({message: 'error when updating user', error});
    }
}   

module.exports = {
    getAllUsers,
    createUser,
    deleteUser,
    updateUser
};
