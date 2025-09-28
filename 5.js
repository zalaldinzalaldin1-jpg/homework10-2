function task5(arr) {
    return[...new Set(arr)];
}
const son1 = [1, 2, 3, 4, 4, 4, 5, 5, 6];
const son2 = task5(son1);

console.log(son2);
