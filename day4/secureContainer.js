const min = 246515;
const max = 739105;

const getFrequencyTable = (string) => {
    const freqs = {};
    for (let i = 0; i < string.length; i++) {
        freqs[string[i]] = string[i] in freqs ? freqs[string[i]] + 1 : 1;
    }

    return freqs;
}

const isInAsscending = (string) => {
    for (let j = 0; j < string.length - 1; j++) {
        if (string[j] > string[j + 1]) return false;
    }

    return true;
}

const hasDoublePresent = (string) => {
    for (let j = 0; j < string.length - 1; j++) {
        if (string[j - 1] !== string[j] &&
            string[j] === string[j + 1] &&
            string[j + 1] !== string[j + 2]) return true;
    }

    return false;
}

const isVaildPassword = (string) => {
    return isInAsscending(string) && hasDoublePresent(string);
}

const passwordsWithinRange = () => {
    let count = 0;

    for (let i = min; i < max; i++) {
        if (isVaildPassword(String(i))) count++;
    }

    return count;
}

console.log(passwordsWithinRange());

