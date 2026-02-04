import mongoose from "mongoose";
import { ProductSchema } from "./schema.js";
import { itemsSchema } from "./productSchema.js";
import { orderSchema } from "./orderSchema.js";
import { RegistrationSchema } from "./RegistrationSchema.js";
import jwt from "jsonwebtoken";


// const products=[
//     {id:1,name:"laptop",price:45000},
//     {id:2,name:"keyboard",price:700},
//     {id:3,name:"mouse",price:500},
//     {id:4,name:"charger",price:2000},
//     {id:5,name:"mobile",price:15000},
//     {id:6,name:"earbuds",price:3000}
    
// ];

// sample urls

const fetchAllProdcuts=()=>{
    return products;
}

const fetchProductById =(id)=>{
    let product=products.find(p=>p.id===id);
    return product;
}

// const saveProduct=(newProduct)=>{
//     products.push(newProduct);
// }



//create the model
let ProductModel =mongoose.model("NewProduct",ProductSchema);

//give the input to model
let addProduct=(newProduct) => {
    new ProductModel(newProduct).save();
}

//give the input to model
let addProducts=(newProducts) => {
    ProductModel.insertMany(newProducts);
}

let deleteProductById= async (id) =>{
    await ProductModel.deleteOne({id: id})
}

// PUT → Replace full object
let replaceProductById = async(id, data) => {
     return await ProductModel.findOneAndReplace(
        { id: parseInt(id) },   // finding by custom id
        data,                   // full new document
        { new: true }
    );
};




//create veg product model
let VegProductModel=mongoose.model("vegProducts",itemsSchema)

//projects methods to add items to db
let addItems= async(newItems) =>{
                await VegProductModel.insertMany(newItems);
};

//get the items from the db
let fetchAllVegItems=async()=>{
             return await VegProductModel.find();
}


let NonVegModel=mongoose.model("NonVegProducts",itemsSchema)

// Add multiple non-veg items to MongoDB
const addNonVegItems = async (items) => {
  return await NonVegModel.insertMany(items);
};

// Fetch all non-veg items from MongoDB
const fetchAllNonVegItems = async () => {
  return await NonVegModel.find();
};


let DesertModel = mongoose.model("DesertProducts", itemsSchema);

// Add multiple desert items
const addDesertItems = async (items) => {
  return await DesertModel.insertMany(items);
};

// Fetch all desert items
const fetchAllDesertItems = async () => {
  return await DesertModel.find();
};


//create orders model
let OrdersModel=mongoose.model("orders",orderSchema);
let createNewOrder = async (orderDetails) => {
    await new OrdersModel(orderDetails).save();
}

//get the all orders from db
const fetchAllOrders = async () => {
    return await OrdersModel.find();   // returns array of all orders
};

//create the registration model
let RegisterModel=mongoose.model("registerUser",RegistrationSchema);

let registerUserService = async (user) => {
  // Check if username already exists
  const usernameExists = await RegisterModel.findOne({ username: user.username });
  if (usernameExists) {
    throw new Error("Username already exists");
  }

  // Check if email already exists
  const emailExists = await RegisterModel.findOne({ email: user.email });
  if (emailExists) {
    throw new Error("Email already exists");
  }

  // If both are free, save the user
  const newUser = new RegisterModel(user);
  return await newUser.save();
};

// LOGIN SERVICE
const userService = async (loginDetails) => {
  const { email, password } = loginDetails;
  // 1️⃣ Find user
  const user = await RegisterModel.findOne({ email });
  if (!user) {
    return {
      status: false,
      message: "Invalid Email",
      user: null,
      token: null
    };
  }

  // 2️⃣ Check password
  if (user.password !== password) {
    return {
      status: false,
      message: "Invalid Password",
      user: null,
      token: null
    };
  }

  // 3️⃣ Generate Token
  const payload = {
    id: user._id,
    email: user.email
  };

  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );

  // 4️⃣ Return final response object
  return {
    status: true,
    message: "Login successful",
    user: {
      id: user._id,
      email: user.email
    },
    token
  };
}


export{fetchAllProdcuts , fetchProductById,addProduct,addProducts,deleteProductById,replaceProductById,addItems,fetchAllVegItems,createNewOrder,fetchAllOrders,registerUserService,userService,addNonVegItems,fetchAllNonVegItems,addDesertItems,fetchAllDesertItems};
