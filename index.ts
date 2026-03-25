// importando o express (sempre preciso disso pra criar servidor)
import express from "express";

const app = express();

// API entender JSON
app.use(express.json());


//SOMA

//
//usar POST quando for enviar dados
app.post("/somar", (req: any, res: any) => {

  const { a, b } = req.body;

  // conta
  const resultado = a + b;

  // retornar alguma coisa pro usuário
  return res.json({ resultado });
});


//SUBTRAÇÃO 

app.post("/subtrair", (req: any, res: any) => {

  const { a, b } = req.body;

  const resultado = a - b;

  return res.json({ resultado });
});


// MULTIPLICAÇÃO 

app.post("/multiplicar", (req: any, res: any) => {

  const { a, b } = req.body;

  const resultado = a * b;

  return res.json({ resultado });
});


//DIVISÃO

app.post("/dividir", (req: any, res: any) => {

  const { a, b } = req.body;

  //verificar se não é zero
  if (b === 0) {
    return res.json({ erro: "não pode dividir por zero" });
  }

  const resultado = a / b;

  return res.json({ resultado });
});


// SERVIDOR 

// rodar na porta 3000
//
app.listen(3000, () => {
  console.log("servidor rodando na porta 3000");
});