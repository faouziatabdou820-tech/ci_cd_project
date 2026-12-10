import express from 'express';
const PORT = 3000
const server = express()


server.get("/",(req,res)=>{
    console.log("bien.......");
    
    res.end("bien réçu");
})




server.listen(PORT,() =>{
    console.log(`Server started on http://127.0.0.1:${PORT}`);
})