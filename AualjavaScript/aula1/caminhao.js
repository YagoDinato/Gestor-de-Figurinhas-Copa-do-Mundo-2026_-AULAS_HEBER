function calcular() {
    let distancia = Number(document.getElementById("Distancia").value);
    let consumo = Number(document.getElementById("consumoCarro").value);
    let combustivel = Number(document.getElementById("precoCombustivel").value);
    let calculo = (distancia / consumo) * combustivel;

    alert("Sua viagem ficou: R$ " + calculo.toFixed(2));
}




