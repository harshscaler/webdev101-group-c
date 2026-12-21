// // Create , Update , Delete (CRUD) , Rename , Move , Copy , Download , Upload , Share , Search , Sort , Filter , Pagination , Export , Import , Print , Preview , History , Versioning , Locking , Unlocking , Archiving , Unarchiving , Tagging , Categorizing , Commenting , Rating , Liking , Disliking , Reporting

// const fs = require('node:fs');

// console.log('Reading file data... from file 1');
// fs.readFile('file1.txt', (err, data) => {
//     if (err) {
//         console.error('Error reading file 1:', err);
//         return;
//     }
//     console.log('File 1 Data:');

//     console.log('Reading file data... from file 2');
//     fs.readFile('file2.txt', (err, data) => {
//         if (err) {
//             console.error('Error reading file 2:', err);
//             return;
//         }
//         console.log('File 2 Data:');

//         console.log('Reading file data... from file 3');
//         fs.readFile('file3.txt', (err, data) => {
//             if (err) {
//                 console.error('Error reading file 3:', err);
//                 return;
//             }
//             console.log('File 3 Data:');
//         });
//     });

// });




// // console.log('File 1 Data:');
// // console.log('File 2 Data:');
// // console.log('File 3 Data:');

let fs = require('fs');

console.log('Reading file data... from file 1');

let file1Promise = new Promise((resolve, reject) => {
    fs.readFile('file1.txt', (err, data) => {
        if (err) {
            reject('Error reading file 1: ' + err);
            return;
        }
        resolve(data.toString());
    });
});

let file2Promise = new Promise((resolve, reject) => {
    fs.readFile('file2.txt', (err, data) => {
        if (err) {
            reject('Error reading file 2: ' + err);
            return;
        }
        resolve(data.toString());
    });
});

let file3Promise = new Promise((resolve, reject) => {
    fs.readFile('file3.txt', (err, data) => {
        if (err) {
            reject('Error reading file 3: ' + err);
            return;
        }
        resolve(data.toString());
    });
});

Promise.all([file1Promise, file2Promise, file3Promise])
    .then((results) => {
        console.log('File 1 Data:', results[0]);
        console.log('File 2 Data:', results[1]);
        console.log('File 3 Data:', results[2]);
    })
    .catch((error) => {
        console.error(error);
    });         