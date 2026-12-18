function rangeSum(a, b) {
    const start = Math.min(a, b);
    const end = Math.max(a, b);
    let sum = 0;

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }

    return sum;
}

function iterationCount(num) {
    let count = 0;

    while (num > 0.1) {
        num = num / 2;
        count++;
    }

    return count;
}

function symbolsReplace(str) {
    if (!str) return str;

    const chars = str.split('');
    let i = 0;

    do {
        if ((i + 1) % 3 === 0) {
            chars[i] = '_';
        }
        i++;
    } while (i < chars.length);

    return chars.join('');
}

module.exports = {
    rangeSum,
    iterationCount,
    symbolsReplace,
};
