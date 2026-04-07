import express from "express";
import mongoose from "mongoose";

const app=express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/Newcollection").then(()=>{
    console.log("MongoDb connected successfully!!");
})
.catch((error)=>{
    console.log("Database connection failed",error);
});




const dbName="Newcollection ";

app.listen(3000,(error)=>{
    if(error){
        console.log(error);
    }else{
        console.log("Server is starting at port :3000");
    }
});

