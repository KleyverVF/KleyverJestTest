function calcularMDC(x, y) {
  let auxiliar;
  while (y !== 0) {
    auxiliar = y;
    y = x % y;
    x = auxiliar;
  }
  return x;
}

module.exports = calcularMDC;
