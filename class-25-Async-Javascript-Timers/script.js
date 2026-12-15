// console.log("Task 1");

// function task2() {
//     console.log("Task 2");
// }

// function task3() {
//     console.log("Task 3");
// }

// task2();
// task3();

// console.log("Task 4");

// Async Javascript

console.log("Task 1");


function task2() {
    console.log("Task 2");
}

function task3() {
    console.log("Task 3");
}

setTimeout(
    () => {
        task2();
    }, 
    3000
)


setTimeout(
    () => {
        task3();
    }, 
    1000
)


let id = setInterval(
    () => {
       console.log("Task 5");
    }, 
    3000
)

console.log("Task 4");

setTimeout(
    () => {
        clearInterval(id);
    }, 
    5000
)