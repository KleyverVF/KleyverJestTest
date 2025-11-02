const calcularMDC = require('../funcoes/mdc');

test('MDC de 48 e 180 deve ser 12', () => {
  expect(calcularMDC(48, 180)).toBe(12);
});

test('MDC de 7 e 13 deve ser 1', () => {
  expect(calcularMDC(7, 13)).toBe(1);
});
