import mongoose from "mongoose";

const ProductSchema=new mongoose.Schema({
    id:Number,
    name:String,
    price:Number
});
export{ProductSchema}; 