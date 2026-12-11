# racha-conta

Divide a conta do restaurante entre pessoas da mesa, sem perder nenhum centavo.

## Como rodar

``` bash
npm install
npm run racha
```

## O que ele mostra

``` bash
Racha-conta: Cantina Bella Nonna
Pessoas na mesa: 4
Itens na conta: 4
Subtotal: R$ 187.50
Quantidade de itens: 5
Itens acima de R$ 50: 2
┌─────────┬───────────────────────────┬────────────┬───────┐
│ (index) │ descricao                 │ quantidade │ preco │
├─────────┼───────────────────────────┼────────────┼───────┤
│ 0       │ 'Pizza grande marguerita' │ 1          │ 72.9  │
│ 1       │ 'Pizza grande calabresa'  │ 1          │ 68.9  │
│ 2       │ 'Refrigerante 2 litros'   │ 2          │ 14.5  │
│ 3       │ 'Petit gâteau'            │ 1          │ 16.7  │
└─────────┴───────────────────────────┴────────────┴───────┘
```

## Como rodar na web

``` bash 
npx serve .
```

Acesse o link http://localhost:3000/web/ para utilizar a interface gráfica.

![Interface do racha-conta com a conta dividida](docs/interface.png)
