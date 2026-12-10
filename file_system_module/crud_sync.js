//import fs from 'fs';
const fs = require('fs');
const { isStringOneByteRepresentation } = require('v8');

fs.writeFileSync("notes.txt","Hello World")

const data = fs.readFileSync("notes.txt","utf8")
console.log(data)

\\ Update Operation 
fs.appendFileSync("notes.txt","Hello Node.js")
if(err){
    console.log(err);
    return
}
console.log("Data: ",data);

})