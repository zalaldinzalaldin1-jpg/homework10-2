function task2() {
    let user = {name: "Ali", age: 20, hobby: "football"};

    if (user.age >= 18) {
        console.log("Underage. User age: ", user.age);
    }else {
        console.log("Adult. User age: ", user.age);
    }
}
task2()