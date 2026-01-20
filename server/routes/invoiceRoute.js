import express from "express";
import authUser from "../middleware/auth.js";
import { createInvoice, singleInvoice } from "../controllers/invoiceController.js";


const invoiceRoute = express.Router();

invoiceRoute.post("/createinvoice", authUser, createInvoice);
invoiceRoute.get("/singleinvoice/:id", authUser, singleInvoice);

export default invoiceRoute;