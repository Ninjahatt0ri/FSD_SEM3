console.log("Sync Start")
for(let i=0;i<=10;i++){
    console.log(i);

}
console.log("Sync End")

console.log("Async Strat")
setTimeout(()=>{
    console.log("SetTimeout");

},1000)
console.log("Async End")