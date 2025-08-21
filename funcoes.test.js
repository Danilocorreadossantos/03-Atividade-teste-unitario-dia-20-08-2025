const funcoes = require("./funcoes")

test("Verificar se o numero é Par",() => {
    const numeroPar = funcoes.ehPar(2);
    expect(numeroPar).toBe(true);
});
test("Verificar se o numero é Par",() => {
    const numeroPar = funcoes.ehPar(1);
    expect(numeroPar).toBe(false);
});

test("verificar se tem mais de cinco letras", ()=>{
    const maiorque5 = funcoes.temMaisDeCincoLetras("abobrinha");
    expect(maiorque5).toBe(true);
})

test("verificar se tem mais de cinco letras", ()=>{
    const maiorque5 = funcoes.temMaisDeCincoLetras("oi");
    expect(maiorque5).toBe(false);
})
 
test("Verificar maior idade", ()=>{
    const maioridade = funcoes.verificarIdade(18);
    expect(maioridade).toBe("maior de idade")
})

test("verificar menor de idade", () =>{
    const maioridade = funcoes.verificarIdade(17);
    expect(maioridade).toBe("menor de idade")
})

test("verificar se retorna a soma correta entre dois numeros",() => {
    const soma = funcoes.somar(2,7);
    expect(soma).toBe(9)
})

test("Verficiar se o nome começa com a letra A", () =>{
    const letraA = funcoes.nomeComecaComA("Ana")
    expect(letraA).toBe(true)
})
 
// nomeComecaComA(nome)
// 🧪 Verificar se o nome começa com a letra A (maiúscula ou minúscula).
 
// campoVazio(texto)
// 🧪 Retornar true se a string for vazia, false caso tenha conteúdo.
 
// senhaValida(senha)
// 🧪 Retornar true se a senha tiver pelo menos 6 caracteres.
 
// tipoNumero(n)
// 🧪 Retornar "positivo" para números positivos, "negativo" para negativos e "zero" para 0.
 
// multiplicar(x, y)
// 🧪 Verificar se a multiplicação dos dois números está correta.
 
// emailValido(email)
// 🧪 Verificar se o e-mail contém o caractere @.
 
// podeVotar(idade)
// 🧪 Retornar true se a idade for maior ou igual a 16.
 
// estaMaiusculo(palavra)
// 🧪 Retornar true se a palavra estiver toda em maiúsculas.
 
// passou(nota)
// 🧪 Retornar true se a nota for maior ou igual a 7.
 
// entreDezEVinte(num)
// 🧪 Retornar true se o número estiver entre 10 e 20 (inclusive).
 
// nomeNaLista(nome)
// 🧪 Verificar se o nome existe em uma lista fixa: ['João', 'Maria', 'Pedro'].
