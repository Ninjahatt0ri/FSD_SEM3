function greet(username, callback,callback2){
    console.log("Welcome")
    setTimeout(()=>{
    callback(callback2)
}, 1000)
}
greet("John", (username)=>{
    console.log(username)
    ()=>{
        ()=>{
            

        }
    }
})