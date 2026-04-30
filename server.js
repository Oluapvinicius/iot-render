const express = require("express");
const app = express();

app.use(express.json());

let dados = []; 


app.post("/sensor", (req, res) => {
    
    const { temp, hum } = req.body; 

    if (!temp || !hum) {
        return res.status(400).send("DADOS INVALIDOS");
    }

    const leitura = { 
        temperatura: temp, 
        umidade: hum, 
        data: new Date() 
    };
    
    dados.push(leitura);
    console.log(leitura); 
    res.send("OK");
});

app.get("/dados", (req, res) => {
    res.json(dados);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});