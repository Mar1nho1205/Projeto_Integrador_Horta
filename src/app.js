
const express = require('express')
const sequilize = require('./database')

const express = require("express")
const sequelize = require('./database')

require('./models')

const app = express()
app.use(express.json())

app.use('/canteiro', require('./rotas/canteiro'));
app.use('/colheita', require('./rotas/colheita'));
app.use('/cultura', require('./rotas/cultura'));
app.use('/plantio', require('./rotas/plantio'));
app.use('/tarefa', require('./rotas/tarefa'));
app.use('/usuario', require('./rotas/usuario'));
app.use('/voluntario', require('./rotas/voluntario'));

sequelize.sync()
.then(() => { app.listen(3000, () => console.log('Servidor aberto em http://localhost:3000'))}) 
.catch(err => console.error('Erro ao iniciar:', err));