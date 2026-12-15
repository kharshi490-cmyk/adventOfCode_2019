const { masses } = require("./fuels");

const sumOfFuels = (masses) =>
    masses.reduce((a, mass) => {
        return a + Math.floor(mass / 3) - 2;
    }, 0);

console.log(sumOfFuels(masses));
