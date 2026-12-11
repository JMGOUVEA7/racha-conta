import { 
  calcularGorjeta, 
  paraCentavos, 
  formatarReais, 
  lerValor, 
  lerPessoas,
  somarItens,
  dividirConta,
  formatarDataHora,
  montarRecibo
} from './conta.js';


//teste do calcularGorjeta

test('gorjeta de 10% sobre R$ 187,50 é R$ 18,75', () => {
  expect(calcularGorjeta(18750, 10)).toBe(1875);
});

test.each([
  [18750, 10, 1875],
  [3330, 15, 500],
  [18755, 10, 1876],
  [8000, 0, 0],
])('calcularGorjeta(%i, %i) dá %i', (subtotal, percentual, esperado) => {
  expect(calcularGorjeta(subtotal, percentual)).toBe(esperado);
});

test('sem o percentual, a gorjeta é de 10%', () => {
  expect(calcularGorjeta(18750)).toBe(1875);
});


// teste do paraCentavos

test.each([
  [187.5, 18750],
  [72.9, 7290],
])('paraCentavos %d dá %i', (reais, esperado) => {
  expect(paraCentavos(reais, esperado)).toBe(esperado);
});

test('paraCentavos %d dá i%', () => {
  expect(paraCentavos(0.1 + 0.2)).toBe(30);
});


// Teste do formatarReais

test.each([
  [18750, 'R$ 187,50'],
  [5, 'R$ 0,05'],
])('formatarReais %i dá %s', (centavos, esperado) => {
  expect(formatarReais(centavos, esperado)).toBe(esperado);
});


// teste do lerValor

test.each([
  ['187,50', 18750],
  ['R$ 187,50', 18750],
  ['R$187,50', 18750],
  ['  187,5 ', 18750],
  ['187.50', 18750],
  ['187', 18700],
])('lerValor("%s") dá %i', (texto, esperado) => {
  expect(lerValor(texto)).toBe(esperado);
});

test.each([
  '',
  'abc',
  '0',
  '0,00',
  '-10',
  '187,505',
])(
  'lerValor("%s") dá null', (texto) => {
    expect(lerValor(texto)).toBe(null);
  });


// teste do lerPessoas

test.each([
  ['4', 4],
  [' 4 ', 4],
  ['1', 1],
  ['50', 50],
])('lerPessoas("%s") dá %i', (texto, esperado) => {
  expect(lerPessoas(texto)).toBe(esperado);
});

test.each(['', '0', '51', '2,5', '-3', 'três'])('lerPessoas("%s") dá null', (texto) => {
  expect(lerPessoas(texto)).toBe(null);
});


// teste do somarItens

test('somarItens soma a conta de exemplo em centavos', () => {
  const itens = [
    { descricao: 'Pizza grande marguerita', quantidade: 1, preco: 72.9 },
    { descricao: 'Pizza grande calabresa', quantidade: 1, preco: 68.9 },
    { descricao: 'Refrigerante 2 litros', quantidade: 2, preco: 14.5 },
    { descricao: 'Petit gâteau', quantidade: 1, preco: 16.7 },
  ];
  expect(somarItens(itens)).toBe(18750);
});

test('somarItens de uma lista vazia dá 0', () => {
  expect(somarItens([])).toBe(0);
});


// teste do dividirConta

test.each([
  [10000, 3,	[3334,3333,3333]],
  [20625,	4,	[5157,5156,5156,5156]],
  [11000,	3,	[3667,3667,3666]],
  [9000,	1,	[9000]],
  [2,	3,	[1,1,0]]
])('dividirConta(%i / %i) dá %j', (total, pessoas, esperado) => {
  expect(dividirConta(total, pessoas)).toEqual(esperado);
});

test('a soma das partes de dividirConta(20625, 4) dá 20625', () => {
  let soma = 0;

  for (const item of dividirConta(20625, 4)) {
    soma += item;
  }

  expect(soma).toBe(20625);
});


// teste do formatarDataHora

test('formatarDataHora mostra dia, mês, ano, hora e minuto', () => {
  const data = new Date(2026, 9, 28, 19, 42);
  expect(formatarDataHora(data)).toBe('28/10/2026 19:42');
});

test('formatarDataHora põe zero à esquerda', () => {
  const data = new Date(2026, 2, 5, 9, 7);
  expect(formatarDataHora(data)).toBe('05/03/2026 09:07');
});


// teste do recibo

test('o recibo no dia 28 de outubro de 2026, às 19h42 dá ', () => {
  const recibo = montarRecibo({
    restaurante: 'Cantina Bella Nonna',
    subtotal: 18750,
    percentual: 10,
    pessoas: 4,
    data: new Date(2026, 9, 28, 19, 42,)
  });

  expect(recibo.split('\n')).toEqual(["Cantina Bella Nonna", 
    "28/10/2026 19:42", 
    "Subtotal: R$ 187,50", 
    "Gorjeta (10%): R$ 18,75", 
    "Total: R$ 206,25",
    "Pessoa 1: R$ 51,57",
    "Pessoa 2: R$ 51,56",
    "Pessoa 3: R$ 51,56",
    "Pessoa 4: R$ 51,56"]);
});