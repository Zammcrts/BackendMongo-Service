const express = require('express');
const router = express.Router();
const {getAllUsers, createUser, deleteUser, updateUser} = require('../controllers/user.controller');

// ruta para obtener todos los usuarios
router.get('/all', getAllUsers);
// ruta para crear nuevo usuario
router.post('/add', createUser);
// ruta para eliminar un usuario
router.delete('/delete/:id', deleteUser);
// ruta para actualizar un usuario
router.put('/update/:id', updateUser);

module.exports = router;