import mongoose from "mongoose";

const itemsSchema=new mongoose.Schema({
    id:Number,
    name:String,
    price:String,
    img:String,
    rating:Number,    
    desc:String
})
export{itemsSchema};