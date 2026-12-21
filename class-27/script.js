function networkCall() {

    let dice = Math.floor(Math.random() * 6) + 1;
    console.log("Dice value: ", dice);

    return dice <= 3 ? true : false;

}

const makingNetworkCall = new Promise((resolve, reject) => {
    console.log("Network call started");

    let result = networkCall();

    if (result) {
        resolve("Network call completed successfully");
    } else {
        reject("Network call failed");
    }
});

makingNetworkCall
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    })
    ;

