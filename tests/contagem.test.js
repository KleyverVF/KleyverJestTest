const contaInteiros = require('../funcoes/contagem');

test('conta 4 inteiros na lista', () => {
  expect(contaInteiros([1, 2.5, 3, 'a', 4], 5)).toBe(3);
});

test('retorna 0 se a lista for vazia', () => {
  expect(contaInteiros([], 3)).toBe(0);
});
