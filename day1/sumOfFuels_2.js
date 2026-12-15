const { masses } = require("./fuels");

const getTotalFuel = (mass) => {
    const fuel = Math.floor(mass / 3) - 2;
    if (fuel <= 0) return 0;

    const sum = fuel + getTotalFuel(fuel);
    return sum;
}

const sumOfFuels = (masses) =>
    masses.reduce((a, mass) => {
        return a + getTotalFuel(mass);
    }, 0);

console.log(sumOfFuels(masses));
