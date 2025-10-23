// Problem 1: Sum of distinct elements
function repeti(a, b) {
    var x = [];
    for (var i = 0; i < a.length; i++) {
        if (!b.includes(a[i])) {
            x.push(a[i]);
        }
    }
    for (var i = 0; i < b.length; i++) {
        if (!a.includes(b[i])) {
            x.push(b[i]);
        }
    }

    var m = [];
    for (var i = 0; i < x.length; i++) {
        if (!m.includes(x[i])) {
            m.push(x[i]);
        }
    }
    var sum = 0;
    for (var i = 0; i < m.length; i++) {
        sum += m[i];
    }

    return sum;
}
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log("Problem 1: Sum of distinct elements =", repeti(set1, set2)); 

// Problem 2: Dot product and orthogonal vectors

function dot_product(v1, v2, ps) {
    ps.value = 0; 
    for (let i = 0; i < v1.length; i++) {
        ps.value += v1[i] * v2[i];
    }
}
function Pairs(pairs) {
    for (let k = 0; k < pairs.length; k++) {
        let ps = { value: 0 }; 
        dot_product(pairs[k].v1, pairs[k].v2, ps);

        if (ps.value === 0) {
            console.log(`Problem 2: Pair ${k + 1} is orthogonal`);
        } else {
            console.log(`Problem 2: Pair ${k + 1} is NOT orthogonal`);
        }
    }
}
const vectorPairs = [
    { v1: [1, 2, 3], v2: [4, 5, 6] },      
    { v1: [1, 0], v2: [0, 1] },            
    { v1: [2, -3, 1], v2: [3, 2, 0] }      
];

Pairs(vectorPairs);
