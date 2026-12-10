const express=require('express')
const mongoose=require('mongoose')
require('dotenv').config();




const app=express();
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("DB connected");
})
.catch((err)=>{
    console.log(err.message)
})
app.listen(process.env.port || 3000,()=>{
    console.log(`Server is loading ${process.env.port||3000}`)
})