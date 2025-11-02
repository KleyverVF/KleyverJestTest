function geraFibonacci(qtd) {
  if (qtd === 0) return [];
  if (qtd === 1) return [0];

  let resultado = [0, 1];
  let i = 2;
  while (i < qtd) {
    resultado.push(resultado[i - 1] + resultado[i - 2]);
    i++;
  }
  return resultado;
}

module.exports = geraFibonacci;
