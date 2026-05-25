// Antes de criar um projeto que usa dependencias do express, abra o terminal e execute: 
//npm init -y 
//npm install express
//Não se esqueça de criar o git gnore: ".gitgnore/" para os node_modules, pois os modulos não podem ser versionados.

// controladores 


//Importando a biblioteca do express 
const express = require('express');

//Criando aplicação do servidor
const app = express();
// criando a porta que o servidor vai rodar 
const PORT = 3000;

app.get("/produtos", (req, res) => {
    const produtos = [
        {id: 1, nome:"notebook", preco: 7500},
        {id: 2, nome:"mouse", preco: 700}

    ]
   
    res.json(produtos);
     console.log(req.method)
})


app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})





