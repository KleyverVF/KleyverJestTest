const verificaPrimo = require('../funcoes/numeroprimo');

test('29 é primo', () => {
  expect(verificaPrimo(29)).toBe(true);
});

test('10 não é primo', () => {
  expect(verificaPrimo(10)).toBe(false);
});
