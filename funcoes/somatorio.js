function somaTotal(valores) {
  let resultado = 0;
  for (const v of valores) {
    resultado += v;
  }
  return resultado;
}

module.exports = somaTotal;
