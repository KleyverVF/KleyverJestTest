const ordenarRapido = require('../funcoes/quicksort');

test('ordena corretamente [5, 3, 8, 1]', () => {
  expect(ordenarRapido([5, 3, 8, 1])).toEqual([1, 3, 5, 8]);
});

test('mantém array ordenado', () => {
  expect(ordenarRapido([1, 2, 3])).toEqual([1, 2, 3]);
});
