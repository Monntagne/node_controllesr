const express = require('express')
const app = express()
const PORT = 3000;

const {listarProdutos} = require("./controllers/productes-controllers.js")
const {listarUsuarios} = require("./controllers/users-controllers.js")


app.get("/produtos", listarProdutos);
app.get("/usuarios", listarUsuarios);

app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})