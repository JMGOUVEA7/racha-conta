// função que transforma reais em centavos
export function paraCentavos(reais) {
    return Math.round(reais * 100)
}

// função calcula a gorjeta
export function calcularGorjeta(subtotal, percentual = 10) {
    return Math.round(subtotal * percentual / 100)
}

// função que transforma e formata centavos para reais
export function formatarReais(centavos){
    return `R$ ${(centavos / 100).toFixed(2).replace('.', ',')}`
}

// função que transforma uma string em um número para conseguir ler
export function lerValor(texto) {
  let limpo = texto.trim();
  limpo = limpo.replace('R$', '');
  limpo = limpo.trim();
  limpo = limpo.replace(',', '.');

  const partes = limpo.split('.');
  const numero = Number(limpo);

  if (limpo === '') {
    return null;
  }

  if (Number.isNaN(numero)) {
    return null;
  }

  if (numero <= 0) {
    return null;
  }

  if (partes.length > 2) {
    return null;
  }

  if (partes.length === 2 && partes[1].length > 2) {
    return null;
  }

  return paraCentavos(numero);
}

// função que transforma em centavos
export function lerPessoas(texto) {
  const pessoas = Number(texto.trim());
  if (Number.isInteger(pessoas) && pessoas >= 1 && pessoas <= 50) {
    return pessoas;
  }
  return null;
}

// função que recebe uma lista de itens e devolve a soma
export function somarItens(itens) {
  let soma = 0;
  for (const item of itens) {
    soma = soma + paraCentavos(item.preco) * item.quantidade;
  }
  return soma;
}


// função que recebe o total em centavos e devolve uma lista com a parte de cada pessoa

export function dividirConta(total, pessoas) {
  const parte = Math.floor(total / pessoas);
  const sobra = total % pessoas;
  const partes = [];
  for (let i = 0; i < pessoas; i++) {
    if (i < sobra) {
      partes.push(parte + 1);
    } else {
      partes.push(parte);
    }
  }
  return partes;
}
