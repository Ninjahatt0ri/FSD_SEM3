console.log("start")
Promise.resolve().then(()=>{console.log("promish resolve")})
setTimeout(()=>{
    console.log("setTimeOut");
},1000)
console.log("end");
console.log("Hello World")