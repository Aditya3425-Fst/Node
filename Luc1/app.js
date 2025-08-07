const fs  = require('fs');

const readData = fs.readFileSync('./env').toString();
readData.split("\n").forEach((variable) => {
    const[key , value] = variable.split("=");
    process.env[key] = value;
    console.log(key , value);
});
setInterval(() => {
    const a = process.env;
    console.log('Hii')
},1000)

