import mongoose from "mongoose";

const orderSchema=new mongoose.Schema(
    {
    items:[
        {id:Number,
        name:String,
        price:String,
        desc:String,
        quantity:Number,
        img:String
    }
    ],
    TotalAmount:{
        type:Number,
        require:true
    },
    OrderDate:{
        type:Date,
        default:Date.now
    },
    DiscountAmount:Number,
    Gst: Number,
    CouponDiscount:Number,
    NetAmount: Number
    
})
export{orderSchema};