// Calcula o percentual de conclusão
function calcularPorcentagem(total, coladas) {
    let percentual = (coladas / total) * 100;
    return percentual.toFixed(1); 
}

//Calcula quantas faltam
function calcularFaltantes(total, coladas) {
    return total - coladas;
}

// Gera a frase com base na porcentagem
function gerarStatusMensagem(porcentagem) {
    if (porcentagem < 50) {
        return "O álbum está no início!!";
    } else if (porcentagem >= 50 && porcentagem < 100) {
        return "Falta pouco!";
    } else {
        return "ÁLBUM COMPLETO! Parabéns pela Conquista";
    }
}

// Desafio Extra: Calcula o custo mínimo estimado baseado em pacotes de R$ 5,00 com 5 figurinhas
function calcularCustoMinimo(faltantes) {
    let pacotesNecessarios = Math.ceil(faltantes / 5); // Math.ceil arredonda para cima se sobrar figurinha
    let custo = pacotesNecessarios * 5;
    return custo.toFixed(2);
}


function atualizarPainel() {
    // Lendo os inputs do HTML 
    let total = Number(document.getElementById("totalFigurinhas").value);
    let coladas = Number(document.getElementById("figurinhasColadas").value);
    

    // Invocando as mini-fábricas 
    let progresso = calcularPorcentagem(total, coladas);
    let faltam = calcularFaltantes(total, coladas);
    let mensagem = gerarStatusMensagem(progresso);
    let custoEstimado = calcularCustoMinimo(faltam);

    // Exibindo os resultados na tela
    document.getElementById("painelResultado").innerHTML = `
        <hr style="margin: 20px 0; border: 1px dashed #e2e8f0;">
        <h3>Estatísticas do seu Álbum:</h3>
        <p><strong>Concluído:</strong> ${progresso}%</p>
        <p><strong>Faltam:</strong> ${faltam} figurinhas</p>
        <p><strong>Custo Mínimo Estimado:</strong> R$ ${custoEstimado}</p>
        <p style="margin-top: 10px; font-style: italic; color: #3182ce;">${mensagem}</p>
    `;
}