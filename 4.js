function task4() {
    let sozlar = ["apple", "banana", "kiwi", "strawberry"];
    let length = sozlar.map(harf => harf.length);
    return length;
}
console.log(task4());

// function task4() {
//     let sozlar = ["apple", "banana", "kiwi", "strawberry"];
//     let harfSoni = 0    ;
//     for (let harf of sozlar) {
//         return harfSoni += harf.length;
//     }
// }
// console.log(task4())