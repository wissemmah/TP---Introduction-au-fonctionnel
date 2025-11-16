const nombres = [1, 2, 3, 4, 5];

const somme = nombres.reduce((acc, current) => acc + current, 0);

console.log(`La somme des entiers de 1 à 5 est : ${somme}`);
