const min = 246515;
const max = 739105;

const getFrequencyTable = (string) => {
    const freqs = {};
    for (let i = 0; i < string.length; i++) {
        if (string[i] === string[i + 1]) {
            freqs[string[i]] = string[i] in freqs ? freqs[string[i]] + 1 : 1;
        }
    }

    return freqs;
}

const isVaildPassword = (string) => {
    let isDoublePresent = false;
    const freqs = {};
    for (let j = 0; j < string.length - 1; j++) {
        if (string[j] > string[j + 1]) return false;

        if (string[j] === string[j + 1]) {
            freqs[string[j]] = string[j] in freqs ? freqs[string[j]] + 1 : 1;
        }

        // if (string[j - 1] !== string[j] &&
        //     string[j] === string[j + 1] &&
        //     string[j + 1] !== string[j + 2]) isDoublePresent = true;

    }

    return Object.values(freqs).includes(1);
    // return Object.values(getFrequencyTable(string)).includes(1);
    // return isDoublePresent;
}

const passwordsWithinRange = () => {
    let count = 0;

    for (let i = min; i < max; i++) {
        if (isVaildPassword(String(i))) count++;
    }

    return count;
}

console.log(passwordsWithinRange());
