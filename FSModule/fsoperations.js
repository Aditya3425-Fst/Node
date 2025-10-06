// import {rename,cp} from 'fs/promises';

// cp("CVFR.jpeg" , "image.png" ,{
//     recursive : true,
//     force : true
// })
// //  await rename("file.txt" , "sentence.txt");
// console.log("copied");

import {rename} from 'fs/promises'
await rename( 'backend.png','image.png');
// await rename( 'image.png','backend.png');
console.log('renamed')
