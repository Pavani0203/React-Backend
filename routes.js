import express from "express";
//import { createProduct } from "./controller";
import { createOrder, createProduct, createProducts, deleteProduct, getAllOrders, getAllProducts, getDesertItems, getNonVegItems, getProductById, getVegItems, loginUser, putProduct, registerUser, saveDesertItems, saveItems, saveNonVegItems } from "./controller.js";
import { verifyToken } from "./authentication.js";

const router=express.Router();

//sample urls
router.get("/getAll",getAllProducts);
router.get("/getproductById/:id",getProductById);


// POST: /api/register
router.post("/register", registerUser);
// POST: Login
router.post("/login", loginUser);

// Route to fetch all veg,non-veg,deserts (public)
router.get("/getVegItems",getVegItems);

router.get("/nonveg", getNonVegItems)

router.get("/deserts", getDesertItems);

// protect the below urls
router.use(verifyToken)
//sample urls
router.post("/save",createProduct);
router.post("/saveAll",createProducts);
router.delete("/deleteById/:id",deleteProduct);
router.put("/putCall/:id",putProduct);


//project urls
// Route to add  items (admin/authorized)
router.post("/saveItems",saveItems);
router.post("/add-nonveg", saveNonVegItems);
router.post("/add-desert", saveDesertItems);

// only authorized user an place the orders
router.post("/orders",createOrder);
router.get("/getAllOrders",getAllOrders);

export{router};