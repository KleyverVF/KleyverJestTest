const geraFibonacci = require('../funcoes/fibonacci');

test('gera 8 primeiros números de Fibonacci', () => {
  expect(geraFibonacci(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test('gera 2 primeiros números de Fibonacci', () => {
  expect(geraFibonacci(2)).toEqual([0, 1]);
});
