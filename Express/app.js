import express from  'express'
import fs from 'fs'
const app = express()
const bookData = JSON.parse(fs.readFileSync("./data/books.json"))
console.log(bookData);

app.get("/api/v1/books" , (req,res)=>{
    res.status(200).json({
        staus: "success",
        data:{
            books: bookData
        }
    })
})

app.get("/api/v1/books/:id",(req,res)=>{
try{
    const book = bookData.find((book)=> book.id === req.params.id)
    if(!book){
        return res.status(404).json({
            status: "fail",
            message: "Book not found"
        })
    }
    res.status(200).json({
        status: "success",
        data:{
            book
        }
    })
}




app.listen(8000,()=>{
    console.log("Server is runnning...")
})