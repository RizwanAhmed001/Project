import express from "express";
import { addProduct, allProducts, deleteProduct, editProduct, singleProduct } from "../controllers/productController.js";
import authUser from "../middleware/auth.js";

const productRoute = express.Router();

productRoute.post("/addproduct",authUser, addProduct);
productRoute.get("/allproducts",authUser, allProducts);
productRoute.get("/singleproduct/:id",authUser, singleProduct);
productRoute.put("/editproduct/:id",authUser, editProduct);
productRoute.delete("/deleteproduct/:id",authUser, deleteProduct);

export default productRoute;