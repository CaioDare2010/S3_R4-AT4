const express = require('express');
const app = express();

const PORT = 8080

const fs = require("fs");

app.get("/eventos", (req, res)=>{
    
    try {
        // Lendo o arquivo JSON
        const data = fs.readFileSync("./eventos.json", "utf-8");

        // Transformando o JSON em objeto JS
        let eventos = JSON.parse(data);

        const {dataEvent} = req.query;

        if (dataEvent) {
            
            eventos = eventos.filter(evento=>
             evento.data == (dataEvent)
            )
        } 
         
        res.status(200).json(eventos);

    } catch (error) {
        console.error("Erro ao ler arquivo JSON:", error);
        res.status(500).json({message: "Erro interno no servidor"});
    }
});


app.listen(PORT, ()=> {
    console.log(`O servidor esta sendo executado na porta http://localhost:${PORT}`)

})