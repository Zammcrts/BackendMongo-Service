const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// configuración de la aplicación
const app = express();
app.use(cors());
app.use(express.json());

//metodos a emplear
//get, post, put, delete

//ruta por defecto
app.get('/', (req, res) =>{
    res.send('servidor funcionando correctamente');
});

// importar rutas
const userRoute = require('./routes/user.route');
// usar rutas
app.use('/api/users', userRoute);



mongoose.connect('mongodb+srv://samcortes480_db_user:DlWzCC9nYxU4t9SA@lenguajescomp.cn1qi7f.mongodb.net/?appName=LenguajesComp')
.then(() => {
    console.log('conexion db exitosa');
    app.listen(3000, () =>{
        console.log('conexion db en 3000');
    });
})
.catch(err => {
    console.error('error al cargar db: ', err);
});

