const { masses } = require("./fuels");

const sumOfFuels = (masses) =>
    masses.reduce((a, mass) => {
        const quotient = Math.floor(mass / 3);
        return a + quotient - 2;
    }, 0);

console.log(sumOfFuels(masses));
