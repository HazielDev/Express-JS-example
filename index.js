const express = require('express')
const app = express();
const PORT = 3000;
const routerApi = require('./routes/rutas')
const setupSwagger = require('./swagger');
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')

app.use(cors());
app.use(bodyParser.json());
routerApi(app);
setupSwagger(app);

mongoose.connect(
    "mongodb+srv://hazieldev_db_user:4Emkg69vfAofMIp3@mondongodb.ftq9e60.mongodb.net/?retryWrites=true&w=majority&appName=mondongodb",
).then(() => {
        app.listen(PORT, () => {
            console.log(`MI PUERTO ${PORT}`)
        });
    })
    .catch(err => {
        console.error('Error conectando a MongoDB:', err.message);
        process.exit(1);
    });
