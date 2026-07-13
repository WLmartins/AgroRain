const sqlite3= require("sqlite3").verbose()
const db = new sqlite3.Database("./agroRain.db", (erro)=>{
    if(erro){
        console.error("Erro ao conectar", erro.message)
        return
    }
    console.log("Banco de dados conectado com sucesso!")
})

module.exports=db;
