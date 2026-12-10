import EventEmitter from "node:events";

const emitter = new EventEmitter()

//Register Event
emitter.on("OrderPlaced", (OrderName,value)=>{
console.log('Order ${orderName} with ${value} has been placed successfully');
})
emitter.on("OrderPlaced", ()=>{
console.log('Notification has been send successfully');
})
emitter.on("OrderPlaced", ()=>{
console.log('Invetory Updated');

})

//trigger the event
emitter.emit("orderplaced","iPhone 18",159000)
emitter.listenerCount("OrderPlaced")
emitter.eventNames()
emitter.removeListener("OrderPlaced",)
emitter.removeAllListner