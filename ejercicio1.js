function crearMultiplicador(base) {
    return function(numero) {
        return base * numero;
    };
}

const multiplicadorPor3 = crearMultiplicador(3);
const multiplicadorPor5 = crearMultiplicador(5);
const multiplicadorPor10 = crearMultiplicador(10);


console.log(`Multiplicador por 3 (5): ${multiplicadorPor3(5)}`);
console.log(`Multiplicador por 3 (8): ${multiplicadorPor3(8)}`);
console.log(`Multiplicador por 5 (4): ${multiplicadorPor5(4)}`);
console.log(`Multiplicador por 5 (7): ${multiplicadorPor5(7)}`);
console.log(`Multiplicador por 10 (2): ${multiplicadorPor10(2)}`);
console.log(`Multiplicador por 10 (9): ${multiplicadorPor10(9)}`);