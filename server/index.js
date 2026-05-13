require('dotenv').config();
const express = require('express')
const sequelize = require("./src/db/models")
require("./src/db")
const apiRouter = require('./src/routes');
const cron = require('node-cron');
const cors = require('cors')
const fileUpload = require('express-fileupload');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express()

const corsOptions = {
    credentials: true,
    origin: "http://localhost:5173",
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};
app.use(cors(corsOptions));

app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({ createParentPath: true }));
app.use('/api', apiRouter);
app.use('/static', express.static(path.join(__dirname, 'src', 'static')));

const start = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync()
        app.listen(3001, () => { console.log('Сервер запущен на порту 3001') })
    } catch (e) {
        console.log(e);
    }
}

start()