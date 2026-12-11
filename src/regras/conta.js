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


// função que recebe uma data e devolve um texto como 28/10/2026 19:42

export function formatarDataHora(data) {
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  const hora = String(data.getHours()).padStart(2, '0');
  const minuto = String(data.getMinutes()).padStart(2, '0');
  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}


// função que devolve o recibo inteiro num texto só, sem imprimir

export function montarRecibo(dados) {
  const gorjeta = calcularGorjeta(dados.subtotal, dados.percentual);
  const total = dados.subtotal + gorjeta;
  const partes = dividirConta(total, dados.pessoas);

  const linhas = [];
  linhas.push(dados.restaurante);
  linhas.push(formatarDataHora(dados.data));
  linhas.push(`Subtotal: ${formatarReais(dados.subtotal)}`);
  linhas.push(`Gorjeta (${dados.percentual}%): ${formatarReais(gorjeta)}`);
  linhas.push(`Total: ${formatarReais(total)}`);
  for (let i = 0; i < partes.length; i++) {
    linhas.push(`Pessoa ${i + 1}: ${formatarReais(partes[i])}`);
  }
  return linhas.join('\n');
}
