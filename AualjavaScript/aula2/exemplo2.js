const carro = { 
    marca: "Ford",
    modelo: "Ka", 
    ano: 2015,

    // Metodo: Ação
    buzinar: function() { 
        console.log("Bi bi!");
    },

    // Uso do THIS para acessar propriedades internas 
    apresentar: function() {
        // 4. Espaços adicionados nas strings para a leitura ficar melhor
        return "A marca é " + this.marca + ". O modelo é " + this.modelo;
    }
}; // 1. Trocado ) por }

// -- EXTRAINDO DADOS 
// Notação de ponto 
console.log(carro.ano); // Saida 2015

// Notacao colchetes (util com variavel)
const campoDinamico = "marca";
console.log(carro[campoDinamico]); 

// Chamando os métodos 
carro.buzinar(); 
console.log(carro.apresentar());