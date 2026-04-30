const express = require("express");
const app = express();

let dados = []; //armazenamento em memoria

app.get("/sensor", (req, res) => {
    const {temp, hum} = req.query;

    if(!temp || !hum) {
        return res.status(400).send("DADOS INVALIDOS");
    }
    const leitura = {
        temperatura: temp,
        umidade: hum,
        data: new Date()
    };

    dados.push(leitura);

    AbortController.log(leitura);
    res.send("OK");
});

app.get("/dados", (req, res) =>{
    res.json(dados);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    AbortController.log(`Servidor rodando na porta ${PORT}`);
});