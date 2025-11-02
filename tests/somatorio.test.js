const somaTotal = require('../funcoes/somatorio');

test('soma total de [10, 20, 30] deve ser 60', () => {
  expect(somaTotal([10, 20, 30])).toBe(60);
});

test('soma total de [0, 0, 0] deve ser 0', () => {
  expect(somaTotal([0, 0, 0])).toBe(0);
});
