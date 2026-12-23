function getUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userData = {
                name: "John Doe",
                age: 30,
                email: "john@gmail.com"
            };
            reject(userData);
        }, 2000);
    }); 
}

async function callGetUser() {

    try {
        console.log("Fetching the user Details");
    
        let userData = await getUserData();
    
        console.log("Data fetched !!!!");
        console.log(userData);
    } catch (error) {
        console.error(error);
    } finally {
        console.log("Fetching Completed")
    }
}

let asyncFunction = callGetUser();

console.log(asyncFunction);
// callGetUser();

// getUserData()
//     .then((userData) => {
//         console.log("User Data:", userData);
//         console.log("This is inside the 1st .then() block, which runs when the promise is resolved.");
//         console.log("ST4");
//     })
//     .catch((error) => {
//         console.error(error);
//         console.log("This is inside the .catch() block, which runs when the promise is rejected.");
//         console.log("ST4");
//     });