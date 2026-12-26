function historize(funct) {
    const history = []
    return function foo(...args) {
        const output = funct(...args);
        history.push({ input: args, output});
        foo.history = history;
        return output;
    };
};

historize.get = function (func) {
    return func.history;
};

function sum(a, b) {
    return a + b;
}

const Sum = historize(sum);
Sum(1, 2);
Sum(1, 3);

const sub = (a, b) => a - b;
const Sub = historize(sub);
Sub(1, 2);
Sub(1, 3);

console.log(historize.get(Sum));
console.log(historize.get(Sub));
