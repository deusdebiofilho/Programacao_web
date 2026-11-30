/*
let nome = 'Deusdebio';
let profissao = "Estudante de ADS";
let cidade = `Floriano`;

console.log(nome);
console.log(profissao);
console.log(cidade);

console.log("Meu nome é " + nome + ", sou " + profissao + " e moro em " + cidade + ".");
*/

/*
console.log('Ele disse: "Estou aprendendo JavaScript!"');

console.log("It's time to code.");

console.log("No Node.js podemos usar 'aspas simples', \"aspas duplas\" e até crases no mesmo texto.");
*/

/*
const produto = "Teclado Mecânico";
const preco = 150.00;
const desconto = 15.00;

let precoFinal = preco - desconto;

console.log(`Produto: ${produto} | Preço Original: R$ ${preco} | Desconto: R$ ${desconto} | Total: R$ ${precoFinal}`);

// Desafio: cálculo diretamente dentro da interpolação
console.log(`Produto: ${produto} | Preço Original: R$ ${preco} | Desconto: R$ ${desconto} | Total: R$ ${preco - desconto}`);
*/

/*  
const TAXA_FIXA = 0.10;
let saldo = 500;

saldo = 600;

console.log("Novo saldo: " + saldo);

// TAXA_FIXA = 0.15;

// Não podemos alterar o valor de uma constante após sua declaração.
console.log("Taxa fixa: " + TAXA_FIXA);
*/

/* 
{
    var vazou = "Consigo ser acessado fora do bloco?";
    let protegido = "Eu fico preso aqui dentro!";
}

console.log(vazou);

// console.log(protegido);
*/

/* 
// Testando redeclaração com var
var nome = "Ana";
var nome = "Carlos";

console.log(nome);

// Testando redeclaração com let
let sobrenome = "Silva";

// let sobrenome = "Souza"; 
// Erro: não podemos declarar novamente uma variável let no mesmo escopo.

// let e const são boas práticas porque evitam redeclarações acidentais,
// tornando o código mais organizado e seguro.
*/

/* 
let num1 = 18;
let num2 = 4;

console.log(`Soma: ${num1 + num2}`);
console.log(`Subtração: ${num1 - num2}`);
console.log(`Multiplicação: ${num1 * num2}`);
console.log(`Divisão: ${num1 / num2}`);
console.log(`Resto da divisão: ${num1 % num2}`);
console.log(`Exponenciação: ${num1 ** num2}`);
*/

/* 
let nota1 = 7.5;
let nota2 = 8.0;
let nota3 = 6.5;

// Forma incorreta: divisão acontece antes da soma
let mediaErrada = nota1 + nota2 + nota3 / 3;

// Forma correta: os parênteses fazem a soma acontecer primeiro
let mediaCorreta = (nota1 + nota2 + nota3) / 3;

console.log(`Média incorreta: ${mediaErrada}`);
console.log(`Média correta: ${mediaCorreta}`);

// Os parênteses alteram a ordem de execução,
// fazendo com que a soma seja realizada antes da divisão.
*/

/* 
let saldoConta = 1000;

console.log(`Saldo inicial: R$ ${saldoConta}`);

saldoConta += 2500;
console.log(`Transação realizada. Saldo atual: R$ ${saldoConta}`);

saldoConta -= 180;
console.log(`Transação realizada. Saldo atual: R$ ${saldoConta}`);

saldoConta -= 420;
console.log(`Transação realizada. Saldo atual: R$ ${saldoConta}`);

saldoConta *= 1.05;
console.log(`Transação realizada. Saldo atual: R$ ${saldoConta}`);

saldoConta /= 2;
console.log(`Transação realizada. Saldo atual: R$ ${saldoConta}`);
*/

/* 
let pontos = 0;
const MULTIPLICADOR = 2;

// Fase 1: derrotou um inimigo comum
pontos += 10;

// Fase 2: coletou um item simples
pontos++;

// Fase 3: recebeu penalidade por dano
pontos -= 5;

// Fase 4: ativou poder especial
pontos *= MULTIPLICADOR;

// Resultado final
console.log("RESULTADO FINAL DO JOGO: Pontuação Final: " + pontos + " | Status: Jogador Vitorioso!");

console.log(`RESULTADO FINAL DO JOGO: Pontuação Final: ${pontos} | Status: Jogador Vitorioso!`);
*/

/* 
let logSistema = "";

// Cabeçalho
logSistema += "[LOG DE EXECUÇÃO - SISTEMA]\n";

// Mensagem 1
logSistema += "> [INFO] Inicializando módulos...\n";

// Mensagem 2
logSistema += "> [SUCCESS] Conexão com banco established.\n";

// Mensagem 3
logSistema += "> [WARN] Memória em 75% de uso.\n";

// Encerramento
logSistema += "> [END] Processo finalizado.";

console.log(logSistema);
*/