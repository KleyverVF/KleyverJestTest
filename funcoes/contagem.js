function contaInteiros(lista, limite) {
  let citado = 0;
  for (let i = 0; i < limite && i < lista.length; i++) {
    if (Number.isInteger(lista[i])) {
      citado++;
    }
  }
  return citado;
}

module.exports = contaInteiros;
