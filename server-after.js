const expres = require('express')
const app = express()
const PORT = 3000


const {listarProdutos} = require("./controllers/productes-controllers.js")
app.get("/produtos", listarProdutos)


app.listen(PORT, () =>{
    console.log(`Servidor Funcionando em http://localhost: ${PORT}`)
})