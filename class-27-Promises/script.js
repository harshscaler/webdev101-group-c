function networkCall() {

    let dice = Math.floor(Math.random() * 6) + 1;
    console.log("Dice value: ", dice);

    return dice <= 3 ? true : false;
}

// setTimeout(() => {
//     console.log("This is inside setTimeout");
// }, 2000);

const makingNetworkCall = new Promise((resolve, reject) => {
    setTimeout(() => {
        let networkCallResult = networkCall();
        if (networkCallResult) {
            resolve("Network call successful");
        } else {
            reject("Network call failed");
        }
    }, 2000);
});

console.log("Making network call...");
console.log(makingNetworkCall);

makingNetworkCall
    .then((message) => {
        console.log(message);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                let networkCallResult = networkCall();
                if (networkCallResult) {
                    resolve("Network call 2 successful");
                } else {
                    reject("Network call 2 failed");
                }
            }, 2000);
        }); 
    })
    .then((message) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                let networkCallResult = networkCall();
                if (networkCallResult) {
                    resolve("Network call 3 successful");
                } else {
                    reject("Network call 3 failed");
                }
            }, 2000);
        });
    })
    .then((message) => {
        console.log("This is inside second then block");
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Network call completed");
    });

