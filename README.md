Projeto de Testes Automatizados com Jest — KleyverJest

Este projeto tem como objetivo aplicar testes unitários automatizados em funções JavaScript utilizando o framework Jest.
Cada função implementada possui testes que garantem o correto funcionamento do código.

Funcionalidades Implementadas

O projeto contém várias funções clássicas de lógica de programação, localizadas na pasta funcoes/:

Função	Descrição
contaInteiros(lista, limite)	Conta quantos números inteiros existem em uma lista até o índice indicado.
somaTotal(valores)	Soma todos os números contidos em um vetor.
ordenarRapido(vetor)	Ordena um vetor utilizando o algoritmo QuickSort.
verificaPrimo(n)	Retorna se um número é primo (true ou false).
calcularMDC(x, y)	Calcula o Máximo Divisor Comum (MDC) entre dois números.
geraFibonacci(qtd)	Gera uma sequência de Fibonacci com o número de elementos informados.
Estrutura dos Testes

Cada função possui um arquivo de teste correspondente na pasta tests/.
Exemplo:

funcoes/fibonacci.js → tests/fibonacci.test.js

funcoes/mdc.js → tests/mdc.test.js

Os testes foram desenvolvidos com o Jest, e cada um possui ao menos dois cenários para validar o comportamento esperado.

Estrutura do Projeto
kleyverJest/
│
├── funcoes/
│   ├── contaInteiros.js


│   ├── somaTotal.js


│   ├── ordenarRapido.js


│   ├── verificaPrimo.js


│   ├── calcularMDC.js


│   └── geraFibonacci.js
│

├── tests/


│   ├── contaInteiros.test.js


│   ├── somaTotal.test.js


│   ├── ordenarRapido.test.js


│   ├── verificaPrimo.test.js


│   ├── calcularMDC.test.js


│   └── geraFibonacci.test.js


│
├── package.json


└── README.md

Como Executar o Projeto

Instale as dependências:

npm install


Execute todos os testes:

npm test


O Jest irá rodar automaticamente todos os arquivos *.test.js dentro da pasta tests/.

Tecnologias Utilizadas

Node.js

Jest (Framework de testes)

JavaScript
