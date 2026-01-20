import express from "express";
import { addCustomer, allCustomers, deleteCustomer, editCustomer, singleCustomer } from "../controllers/customerController.js";
import authUser from "../middleware/auth.js";

const customerRoute = express.Router();

customerRoute.post("/addcustomer",authUser, addCustomer);
customerRoute.get("/allcustomers",authUser, allCustomers);
customerRoute.get("/singlecustomer/:id",authUser, singleCustomer);
customerRoute.put("/editcustomer/:id",authUser, editCustomer);
customerRoute.delete("/deletecustomer/:id",authUser, deleteCustomer);

export default customerRoute;