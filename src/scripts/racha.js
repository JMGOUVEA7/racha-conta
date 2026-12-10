import fs from "node:fs";
import pc from "picocolors";
import {
  calcularGorjeta,
  formatarReais,
  lerValor,
  lerPessoas,
  somarItens,
  dividirConta
} from "../regras/conta.js";

const texto = fs.readFileSync("src/data/conta.json", "utf-8");
const conta = JSON.parse(texto);


// título
console.log("Racha-conta:", conta.restaurante);

// Pessoas
let pessoas = conta.pessoas;
if (process.argv[3]) {
  pessoas = lerPessoas(process.argv[3]);
}

// subtotal centavos
let subtotalCentavos = somarItens(conta.itens);
if (process.argv[2]) {
  subtotalCentavos = lerValor(process.argv[2]);
}

if (subtotalCentavos === null) {
  console.log(`Valor inválido: "${subtotalCentavos}". Digite como 187,50 ou "R$ 187,50".`)
} 
else if(pessoas <= 0){
  console.log(`Valor inválido: "${process.argv[3]}". Digite um número inteiro de 1 a 50..`)
} 
else if (pessoas === null) {
  console.log(`Número de pessoas inválido: "${process.argv[3]}". Digite um número inteiro de 1 a 50.`);
} 
else {

  // DECLARAÇÃO DAS VARIÁVEIS

  const gorjetaCentavos = calcularGorjeta(subtotalCentavos, conta.gorjeta);
  const totalCentavos = subtotalCentavos + gorjetaCentavos;
  const Total = formatarReais(totalCentavos);
  const partes = dividirConta(totalCentavos, pessoas);
  const sobra = totalCentavos % pessoas;
  const filtro = conta.itens.filter((numero) => numero.preco > 50);

  // Unidades pedidas quantidades de todos os itens
  const UnidadesPedidas = conta.itens.reduce(
    (total, item) => total + item.quantidade,
    0,
  );

  // IMPRIMIR RESULTADOS

  // título
  console.log(pc.bold('Racha-conta:'), conta.restaurante);

  //quantidade de pessoas
  console.log('Pessoas na mesa:', pessoas);

  // itens na conta
  console.log("Itens na conta:", conta.itens.length);

  // tabela de itens
  console.table(conta.itens);

  console.log(`Subtotal: ${formatarReais(subtotalCentavos)}`);

  console.log(`Gorjeta (${conta.gorjeta}%): ${formatarReais(gorjetaCentavos)}`);

  console.log(`Total: ${Total}`);

  console.log(`Unidades pedidas: ${UnidadesPedidas}`);

  console.log("Itens acima de R$ 50: ", filtro.length);

  for (let i = 0; i < partes.length; i++) {
    console.log(`Pessoa ${i + 1}: ${formatarReais(partes[i])}`);
  }
}

