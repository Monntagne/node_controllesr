function listarUsuarios(req, res){
    const usuarios = [
        {id:1, nome: "Vinicius"},
        {id:2, nome: "Bruno"}
    ];
    res.json(usuarios)
}


module.exports ={
    listarUsuarios
}