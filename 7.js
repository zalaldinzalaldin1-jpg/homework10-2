function task7() {
    let son = 1;
    let intervalId = setInterval(function() {
        console.log(son);
        if (son === 5) {
            clearInterval(intervalId);
        }
        son++;
    }, 1000);
}
task7();