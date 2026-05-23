//Definindo a "Fabrica" (classe)
// Nota: Classes não sofrem Hoisting! Devem vir ates do uso 

class Carro {
    constructor(marca, modelo, modelo ) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = this.ano;

    }

    buzinar() {
        return "Bi bi";
    }
}

//Instanciando a frota 
const uno = new Carro("Fiat", "Uno", 2001);
const gol = new Carro("Volkswagem", "Gol", 2013);

console.log (uno.marca); //Fiat
console.log(gol.modelo) //Gol

//Custmom
gol.ano = 2014;
console.log(gol.ano) //2014