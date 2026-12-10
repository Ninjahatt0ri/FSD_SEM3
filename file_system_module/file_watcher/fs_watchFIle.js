import fs from 'fs'

fs.watchFile("notes.txt",(curr,prev)=>{
    console.log(curr);
    console.log(prev);
})