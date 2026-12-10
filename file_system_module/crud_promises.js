import fs from "fs/promises"

fs.writeFile("notes.txt", "FS module")
.then((response)=>{
console.log("response:", response);
})
.catch((error)=>{
    console.log(error);
})

fs.writeFile("notes.txt"encoding: "utf8")
.then((response)=>{
console.log("response:", response);
})
.catch((error)=>{
    console.log("error:", error.message);
})

async function updateFile(filename){
    await fs.appendFile("filename", "Convolution Nueral Networks")
    console.log("File updated successfully");
}

updateFile("notes.txt")
