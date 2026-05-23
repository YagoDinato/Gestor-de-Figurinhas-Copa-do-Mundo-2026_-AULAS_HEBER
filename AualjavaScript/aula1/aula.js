 function processarMadeira(material){
    let produtoFinal = "Cadeira de " + material;
    return produtoFinal;
 }

 console.log(processarMadeira("Ferro")) // fornece o dado para a variavel material 


 // OUTRA FUNCAO DE SOMA 
 function soma(valor1, valor2) {
    return (valor1 + valor2);
 }

 console.log(soma(50,10));

 //Soma PARTE 2 

 function somar(v1,v2) {
    return v1 + v2;

 }
~
// Invocando com diferentes valores 
console.log("Pedido 1", somar(10, 10));
console.log("Pedido 2", somar(2310, 23));
console.log("Pedido 3", somar(5.5, 4.5));

// Cotacao 
function realParaDolar(valorDolar, valorReal) {
    var total = valorDolar * valorReal;
    return "O valor em real é R$" + valorReal.toFixed(2) + "e em dollar é $" + total.toFixed(2);
}

console.log("Valor da cotação", realParaDolar(5.06, 100.00));


// Direto no COD 
function saudacao() {
    console.log("Maquina Ligada!");
}
saudacao();

// 2. Atruibuida a variavel (Guardar o resultado para de )
function calcularMedia(n1, n2) {
    return (n1 + n2) / 2;
}

var minhaMedia = calcularMedia(8,10) //Resultado Guardado
console.log("Minha média guardada é", minhaMedia);

//Converter Faremheit

function paraCelsius(valorFaremheit) {
    // A fomula complexa fica escondida aqui dentro
    return (5/9) * (valorFaremheit - 32);

}

var temperaturaCelsius = paraCelsius(77);
console.log("A temperatura convertida é:", temperaturaCelsius); 

// Imposto 

function calcularImposto(valor) {

    return valor * 0.15; // 15% de Imposto
}

//Varias partes do sistema usam a mesma regra 
console.log("Imposto do Produto A é", calcularImposto(100));
console.log("Imposto do Produto B é", calcularImposto(500));
console.log("Imposto do Produto C é", calcularImposto(1000));