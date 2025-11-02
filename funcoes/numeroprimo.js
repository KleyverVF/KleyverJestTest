function verificaPrimo(n) {
  if (n < 2) return false;
  if (n % 2 === 0 && n !== 2) return false;
  let divisor = 3;
  while (divisor <= Math.sqrt(n)) {
    if (n % divisor === 0) return false;
    divisor += 2;
  }
  return true;
}

module.exports = verificaPrimo;
