const express = require('express');
const app = express();

const PORT = 8080

const fs = require("fs");

app.get("/usuarios", (req, res)=>{
    
    try {
        // Lendo o arquivo JSON
        const data = fs.readFileSync("./usuarios.json", "utf-8");

        // Transformando o JSON em objeto JS
        let usuarios = JSON.parse(data);

        const {nomeUsuario,IdUsuario,Email} = req.query;

         if (nomeUsuario) {

            usuarios = usuarios.filter(usuario=>
                usuario.nome.toLowerCase()
                .includes(nomeUsuario.toLowerCase())
            )
         }
         
         if (IdUsuario) {

            usuarios = usuarios.filter(usuario=>
                usuario.id == (IdUsuario)
            )
         }

         if (Email) {

            usuarios = usuarios.filter(usuario=>
                usuario.email.toLowerCase()
                .includes(Email.toLowerCase())
            )
         }
        res.status(200).json(usuarios);

    } catch (error) {
        console.error("Erro ao ler arquivo JSON:", error);
        res.status(500).json({message: "Erro interno no servidor"});
    }
});


app.listen(PORT, ()=> {
    console.log(`O servidor esta sendo executado na porta http://localhost:${PORT}`)

})