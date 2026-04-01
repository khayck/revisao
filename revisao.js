const express = require('express');
const app = express();
const porta = 8080;
app.get('/', (req, res) => {
    res.send("sabrina carpenter diva");
});

app.get('/pedircafe', (req, res) => {
    res.send("pedindo cafe");
    let precoCafe = 8;
    let precoPedido = 0;
    for (let i = 0; i <= 7; i++) {
        precoPedido += precoCafe;
        console.log("aumentando", precoPedido);
    }
    if (precoPedido >= 30) {
        precoPedido = precoPedido - 5;
        console.log("Desconto Aplicado" + precoPedido);
    } else if (precoPedido >= 50) {
        console.log("voce ganhou um brinde! um brownie!")
    } else {
        console.log("Desconto Nao Aplicado" + precoPedido);
    }
});

app.listen(porta, () => { });
