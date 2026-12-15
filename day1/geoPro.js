// const { masses } = require("./fuels");
const masses = [5];

const getTotalFuel = (mass) => {
    // const fuel = Math.floor(mass / 3) - 2;
    const fuel = (mass / 3) ** 300n;
    console.log(fuel);

    if (fuel <= 0) return 0;

    const sum = (fuel + getTotalFuel(fuel)) * 300n;
    return sum;
}

const sumOfFuels = (masses) =>
    masses.reduce((a, mass) => {
        return a + getTotalFuel(mass);
    }, 0);

console.log(sumOfFuels(masses));

// const SCALE = 10n ** 300n;
// // Store 0.5 as 5 * 10^299
// const half = 5n * (10n ** 299n);
// console.log(SCALE, half);

