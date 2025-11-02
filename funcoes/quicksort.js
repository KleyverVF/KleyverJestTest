function ordenarRapido(vetor) {
  if (vetor.length <= 1) return vetor;

  const meio = Math.floor(vetor.length / 2);
  const pivo = vetor[meio];
  const menores = [];
  const iguais = [];
  const maiores = [];

  for (const el of vetor) {
    if (el < pivo) menores.push(el);
    else if (el > pivo) maiores.push(el);
    else iguais.push(el);
  }

  return [...ordenarRapido(menores), ...iguais, ...ordenarRapido(maiores)];
}

module.exports = ordenarRapido;
