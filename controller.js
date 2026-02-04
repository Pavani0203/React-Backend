import redisClient from "./redisClient.js";
import { fetchAllProdcuts, fetchProductById, addProduct, addProducts, deleteProductById, replaceProductById, addItems, fetchAllVegItems, createNewOrder, fetchAllOrders, registerUserService, userService, addNonVegItems, fetchAllNonVegItems, addDesertItems, fetchAllDesertItems} from "./service.js";

//sample urls

const getAllProducts = (req, res) => {
    const products = fetchAllProdcuts();
    res.send(products);
};

const getProductById=(req,res) =>{
    let id=parseInt(req.params.id);
    let product=fetchProductById(id);
    res.send(product)
}

const createProduct=(req,res) =>{
    console.log("BODY RECEIVED:", req.body);
    let newProduct=req.body;
    addProduct(newProduct);
    res.send("Product added successfully");
}


const createProducts=(req,res) => {
    //get the array of new products from the request body
    let newProducts=req.body;
    //send the array to service fun to add all products
    addProducts(newProducts);
    res.send(" Array of Products added successfully");
}


const deleteProduct=(req,res) =>{
    let id=req.params.id;
    //service fun
    deleteProductById(id);
    res.send(`product with id ${id} is deleted successfully`)
}
const putProduct = (req, res) => {
    let id = req.params.id;
    let data = req.body;
    //service fun
    replaceProductById(id, data);

    res.send(`Product with id ${id} is replaced successfully`);
};


 // Save  veg items in MongoDB and clear Redis cache
const saveItems = async (req, res) => {
  try {
    let newItems = req.body;
    await addItems(newItems); // save in MongoDB

    await redisClient.del("vegItems");

    res.status(201).json({ message: "Items added in the database and cache cleared" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving items", error: error.message });
  }
};

//get vegitems from the db
const getVegItems = async (req, res) => {
    console.log("getVegItems called");
  const cacheKey = "vegItems";

  try {
    // 1. Check Redis cache
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      console.log("Veg items from Redis cache");
      return res.status(200).json(JSON.parse(cachedData));
    }

    // 2. Fetch from MongoDB
    const vegitems = await fetchAllVegItems();

    // 3. Store in Redis
    await redisClient.set(cacheKey, JSON.stringify(vegitems), {
      EX: 3600, // cache expires in 1 hour
    });

    console.log("Veg items from MongoDB & cached to Redis");
    return res.status(200).json(vegitems);

  } catch (err) {
    console.error("Error in getVegItems:", err);
    return res.status(500).json({ message: "Server error fetching veg items", error: err.message });
  }
};



// Save Non-Veg items to DB and clear Redis cache
const saveNonVegItems = async (req, res) => {
  try {
    const newItems = req.body;

    // Save to MongoDB
    await addNonVegItems(newItems);

    // Clear Redis cache
    await redisClient.del("nonVegItems");

    res.status(201).json({
      message: "Non-Veg items added to database and cache cleared",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error saving Non-Veg items",
      error: error.message,
    });
  }
};

// Get Non-Veg items (Redis → MongoDB → Redis)
const getNonVegItems = async (req, res) => {
  const cacheKey = "nonVegItems";

  try {
    // 1️⃣ Check Redis cache
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      console.log("Non-Veg items from Redis cache");
      return res.status(200).json(JSON.parse(cachedData));
    }

    // 2️⃣ Fetch from MongoDB
    const nonVegItems = await fetchAllNonVegItems();

    // 3️⃣ Store in Redis (cache for 1 hour)
    await redisClient.set(cacheKey, JSON.stringify(nonVegItems), {
      EX: 3600,
    });

    console.log("Non-Veg items from MongoDB & cached to Redis");
    return res.status(200).json(nonVegItems);
  } catch (err) {
    console.error("Error in getNonVegItems:", err);
    return res.status(500).json({
      message: "Server error fetching non-veg items",
      error: err.message,
    });
  }
};

// Save desert items
const saveDesertItems = async (req, res) => {
  try {
    const newItems = req.body;
    await addDesertItems(newItems);
    await redisClient.del("desertItems"); // Clear cache
    res.status(201).json({ message: "Desert items added & cache cleared" });
  } catch (error) {
    res.status(500).json({ message: "Error saving desert items", error: error.message });
  }
};

// Get desert items
const getDesertItems = async (req, res) => {
  const cacheKey = "desertItems";
  try {
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) return res.status(200).json(JSON.parse(cachedData));

    const desertItems = await fetchAllDesertItems();
    await redisClient.set(cacheKey, JSON.stringify(desertItems), { EX: 3600 });

    res.status(200).json(desertItems);
  } catch (error) {
    res.status(500).json({ message: "Error fetching desert items", error: error.message });
  }
};



//create the order in the database
const createOrder=(req,res)=>{
    const orderDetails=req.body;
    //send the order to service fun
    createNewOrder(orderDetails);
    res.send("order created successfully");
}

const getAllOrders = (req, res) => {
    
    fetchAllOrders()
    .then((orders) => {
        res.status(200).json({
            message: "Orders fetched successfully",
            data: orders
        });
    })
    .catch((err) => {
        res.status(500).json({
            message: "Error fetching orders",
            error: err.message
        });
    });

};

const registerUser = (req, res) => {
let user=req.body;
   registerUserService(user)
     .then((user) => {
      res.status(201).json({
        //success: true,
        message: "User registered successfully",
        //data: user
      });
    })

    .catch((error) => {
      res.status(400).json({
        success: false,
        message: error.message
      });
    });
};

const loginUser = (req, res) => {
  let loginDetails = req.body;

  userService(loginDetails)
    .then((result) => {

      if (!result.status) {
        // failed
        return res.status(400).json(result);
      }

      // success
      return res.status(200).json(result);
    })
    .catch((error) => {
      return res.status(500).json({
        status: false,
        message: error.message,
        user: null,
        token: null
      });
    });
};


export{ getAllProducts ,getProductById,createProduct,createProducts,deleteProduct,putProduct,saveItems,getVegItems,createOrder,getAllOrders,registerUser,loginUser,getNonVegItems,saveNonVegItems,getDesertItems,saveDesertItems};
