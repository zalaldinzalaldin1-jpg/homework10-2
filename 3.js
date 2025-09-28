function task3(tugilganYil) {
    const date = new Date();
    const hozirgiyil = date.getFullYear();

    const yosh = hozirgiyil - tugilganYil;
    return yosh;
}
console.log(task3(2008));