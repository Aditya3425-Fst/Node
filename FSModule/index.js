// In this folder we learn WRITE in the file using FS Module. 

import fs from 'fs/promises';
// const bufferfile = await fs.readFile('./CVFR.jpeg');

// console.log(bufferfile);

// fs.writeFile('/Users/adityakumartiwari/Desktop/CVFR.jpeg' , bufferfile );


// const argument =  process.argv.slice(2)

// console.log(argument)

setInterval(() => {
    fs.writeFile('file.txt' , new Date().toLocaleTimeString());
}, 500);
