import fs from 'fs/promises';
const filePath = process.argv[2];


const contentCount  = await fs.readFile(filePath , 'utf-8');

const wordArray = contentCount.split(/[\W]/).filter((w) => w)

const wordsCount = {

}
wordArray.forEach((words) => {
    if(words in wordsCount){
        wordsCount[words] += 1;
    }else{
        wordsCount[words] = 1;
    }
})


console.log(wordsCount);