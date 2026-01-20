import express from "express";
import {
  customerWiseReport,
  dateWiseReport,
  salesReport
} from "../controllers/reportController.js";

import authUser from "../middleware/auth.js";

const reportRoute = express.Router();

reportRoute.get("/report/customer/:customerId", authUser, customerWiseReport);
reportRoute.get("/report/date", authUser, dateWiseReport);
reportRoute.get("/report/sales", authUser, salesReport);

export default reportRoute;
