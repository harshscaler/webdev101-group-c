// // let name = "harsh";
// // let age = 100;

// // localStorage.setItem('name' , name);
// // localStorage.setItem('age' , age);
// localStorage.setItem('name' , 'rahul')

let storedName = localStorage.getItem('name');
let storedAge = localStorage.getItem('age');


// // console.log(name , age);
console.log(typeof storedName , typeof storedAge);

let user = {
    name : 'harsh',
    age : 100
}

console.log(user);

localStorage.setItem('user' , JSON.stringify(user));

let storedUser = JSON.parse(localStorage.getItem('user'));

console.log(storedUser);