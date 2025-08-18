// use the import type should be module. 

import fs from 'node:fs/promises';

// const a = fs.readFileSync('./index.html' , 'utf-8') 

// fs.readFile('./index.html', (err,data) => {
//     const content = data.toString();
//     console.log(content);
// })

const a = await fs.readFile("./index.html")
console.log(a.toString())
console.log('end'); 