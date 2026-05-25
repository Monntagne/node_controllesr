

//Função responsável por listar os produtos. 
function listarProdutos(req, res){
    const produtos = [
        {id: 1, nome:"notebook", preco: 7500},
        {id: 2, nome:"mouse", preco: 700}
    ];
    res.json(produtos);
    console.log(req.method)
};

// Exporta a função para que ela possa sert utilizada em outros arquivos. 
module.exports ={
    listarProdutos
};