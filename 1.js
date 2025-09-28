function task1(item) {
    let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let juftliklar = a.filter(function(item){
        return item % 2 === 0;
    });
        return juftliklar;
}
console.log(task1());

