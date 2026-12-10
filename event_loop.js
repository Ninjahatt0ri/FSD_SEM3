//const fs = require("fs")
import fs from 'fs'
console.log("Synchronous task")

setTimeout(()=>{
    console.log("SetTimeout");
    },2000)

    setInterval(function (){
        console.log("SetInterval");

    },2000)

    //microTask Queue
    //nextTick Queue

fs.writeFile("notes.txt","Hello ELCE-B",function(err){
    if(err){
        console.log(err);
        return
    }
    setTimeout(()=>{
        console.log("setTimeout Inside fs write method");
    },0)
    
    setImmediate(()=> {
        console.log("setImmediate");
    })
    
        console.log("File has been written");

})
setImmediate(()=> {
        console.log("setImmediate");
    })
    console.log("Another Synchronous task")

    Promise.resolve().then(()=>{
        console.log("Promise Resolved");
    })

     process.nextTick(()=>{
        console.log("Next Tick");

     })